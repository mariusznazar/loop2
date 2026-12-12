# Styleguide guidelines — interfejs gry loop2 w przeglądarce

- **Discipline:** styleguide
- **Applies to:** browser-view

## When to read

Przed zmianą dowolnego pliku części `browser-view`; jej pliki wymienia
`foundations/part_map.md`. Styleguide przyjmuje szablon przypiętego the-way
bez odstępstw zgodnie z D-38.

## Roles

| Role              | Kind       | Meaning for the user                                                                                                                                                                                                                                                                                                                                                         | Text on it | Decision |
| ----------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | -------- |
| `page`            | background | Tu jest gra.                                                                                                                                                                                                                                                                                                                                                                 | `text`     | D-40     |
| `panel`           | background | To osobny, wydzielony blok, także plakietka nad głową postaci, plakietka lecącej ikony zasobu i plakietka odkrycia w scenie, oraz blok, który leży nad ekranem, jak ramka podpowiedzi samouczka, okno reguły, rozwinięte menu „Konto”, okienko i arkusz szczegółów przedmiotu, objaśnienie plakietki wskrzeszeń i okno „Autorzy grafiki”. | `text` | D-40 |
| `highlight`       | background | Ten wiersz albo tor, także tor paska nad głową postaci, tor paska wymagania warunku mapy w nagłówku, tor paska rozwiązanych map krainy na ekranie Mapy i tor pasków sytości, zdrowia i energii natury w wierszu ciała, jest zaznaczony albo ta kontrolka, także cały wiersz zwijaka, jest pod kursorem; pod kursorem nie dostają go główny przycisk, którego tekst by na nim zniknął, ani przycisk komórki wiersza ciała, bo w tym kolorze stoi tor jego paska; stoi też stale, bez żadnego kursora, jako tło rzeczy wyodrębnionej na swojej karcie albo w swoim bloku, jaśniejsze niż ta karta albo ten blok: kafla skrzynki, kafelka miejsca wyposażenia, plakietki wskrzeszeń, bloku wyboru miejsca, pola obrazka w karcie nagłówka ekranu Postać, kwadratu ikony w szczegółach przedmiotu i kafelka postaci w karcie „Wyślij na wyprawę”, a także innych rzeczy tego rodzaju, które nazywa D-40; kontrolka na takim tle ma ramkę w `control-border` i pod kursorem nie zmienia ani tła, ani ramki, a rzecz, której się nie klika, ma ramkę w `divider` albo żadnej. | `text` | D-40 · D-500 |
| `rule-winning`    | background | Ta reguła programu wygrywa teraz.                                                                                                                                                                                                                                                                                                                                            | `text`     | D-40     |
| `rule-running`    | background | Czynność tej reguły programu trwa teraz.                                                                                                                                                                                                                                                                                                                                     | `text`     | D-40     |
| `divider`         | other      | Tu kończy się jedna sekcja, a zaczyna następna; stoi też jako ramka pasa krainy i kółka kłódki, mapy jeszcze nieotwartej, na ekranie Mapy.                                                                                                                                                                                                                                  | —          | D-40 · D-149 |
| `control-border`  | other      | To da się kliknąć albo wpisać, także kafelek postaci w karcie „Wyślij na wyprawę” na swoim stałym tle `highlight` i pierścień jego znaczka wyboru.                                                                                                                                                                                                                           | —          | D-40     |
| `accent`          | other      | Tu działa gracz albo gra prowadzi tu jego wzrok: wypełnienie głównego przycisku, także „Wejdź jako {imię} →” i „Wejdź →”, i toru włączonego przełącznika ustawienia, tekst i ramka akcji sekcji, także „Oceń na 12 ziarnach” i „Puść w pętlę”, licznik pod nazwą zakładki, który zaprasza do działania, jak „{n} czeka” pod „Krainy”, linia pod wybraną zakładką i pod bieżącą pozycją paska menu, belka po lewej nagłówka sekcji, ramka albo belka tego, czego szczegóły stoją otwarte obok listy albo nad nią, ramka każdego bloku, który leży nad ekranem na `panel`, i, na ekranie Mapy, ramka i ikona albo „●” kółka mapy, która czeka, ramka karty „Wyślij na wyprawę”, kropka znaczka wyboru na kafelku wybranej postaci i linia u góry paska przypiętego do dołu ekranu w układzie telefonu. Jako tekst stoi na `page`, `panel` i `highlight`, a na obrazie tylko jako „● czeka” u dołu obrazu na górze strony mapy (D-272); poza tymi użyciami nie stoi nigdzie. | — | D-499 |
| `on-accent`       | other      | Tekst głównego przycisku na jego wypełnieniu w `accent`; stoi też jako gałka włączonego przełącznika ustawienia, choć gałka nie jest tekstem, z co najmniej 3:1 wobec toru w `accent`. | — | D-499 · D-40 · D-42 |
| `selected`        | other      | To jest wartość wybrana w ustawieniu; w oknie reguły i oknie grupy także otwarty warunek, jego wybór i wybrana komórka; stoi też jako ramka włączonego przełącznika ustawienia i jako ramka wybranego kafelka postaci w karcie „Wyślij na wyprawę”. Zakładka, bieżąca pozycja paska menu i to, co stoi otwarte, biorą `accent`, nie tę rolę. | — | D-40 · D-499 |
| `condition-unmet` | other      | Warunek tej reguły programu albo grupy reguł nie jest spełniony; jest to pasek stanu, bez progu kontrastu.                                                                                                                                                                                                                                                                   | —          | D-40     |
| `text-strong`     | text       | Nazwa, nagłówek albo wartość, na którą patrzy się najpierw; stoi też jako napis włączonego przełącznika ustawienia; stoi też na ikonie czynności nad głową postaci, na ikonie zasobu lecącej do maga, na ikonie na każdej plakietce odkrycia w scenie i na ikonach rysunku mapy, choć obok nich nie ma tekstu; stoi też jako wypełnienie paska energii natury w wierszu ciała, choć wypełnienie nie jest tekstem, z co najmniej 3:1 wobec toru w `highlight` przy pełnym kryciu, i jako nazwa wartości w przycisku komórki wiersza ciała pod kursorem i wtedy, gdy jej objaśnienie stoi otwarte; stoi też jako jasny środek kreski temperatury teraz na skali temperatury w wierszu ciała, między jej ciemnymi bokami, choć nie jest tekstem. | — | D-40 · D-43 |
| `text`            | text       | Treść do przeczytania; stoi też jako wypełnienie paska wymagania warunku mapy w nagłówku, póki wymaganie nie jest spełnione, i jako wypełnienie paska wprawy drzewa na ekranie Postać, choć wypełnienie nie jest tekstem.                                                                                                                                                                                                              | —          | D-40     |
| `text-secondary`  | text       | Opis, wyjaśnienie albo dopisek, także dopisek pod temperaturą i pod sytością w wierszu ciała, poza „marznie” i „głoduje”; stoi też jako nazwa niewybranej zakładki i niezaznaczonej pozycji paska menu oraz jako gałka i napis wyłączonego przełącznika ustawienia, choć gałka nie jest tekstem, z co najmniej 3:1 wobec toru w `text-disabled` (D-42). | — | D-40 · D-42 · D-276 · D-277 |
| `text-label`      | text       | Nazwa pola, data albo słowo, które łączy warunki albo warunek z czynnością: „i”, „lub” i „→”; stoi też jako licznik pod nazwą zakładki i jako linie nawiasu warunku, choć linie nie są tekstem, oraz, na ekranie Mapy, jako ikona kłódki, mapy jeszcze nieotwartej, i jej warunek otwarcia pod kółkiem, „? · po: {mapa}” albo „?”. | — | D-40 · D-276 · D-149 |
| `text-disabled`   | text       | Tego teraz nie da się użyć; stoi też jako tor wyłączonego przełącznika ustawienia, choć tego przełącznika da się użyć, a tor nie jest tekstem; stoi też jako tor paska wprawy drzewa na ekranie Postać, choć tor nie jest tekstem, z progiem 2:1 wobec `page`, `panel` i `highlight`, teł, na których stoi (D-42). | — | D-40 |
| `positive`        | text       | To działa, jest w porządku albo jest teraz aktywne; stoi też jako pasek stanu reguły programu, której warunek jest spełniony i która może ruszyć, jako wypełnienie paska postępu nad głową postaci oraz jako tekst przycisku „Odbierz”, który wypłaca czekającą wprawę, i jako ramka kółka rozwiązanej mapy na pasie krainy, z „✓”, oraz jako wypełnienie paska rozwiązanych map krainy, na torze w `highlight`, z co najmniej 3:1 wobec toru przy pełnym kryciu; spełnione wymaganie warunku mapy w nagłówku ma w tej roli nazwę, liczby i wypełnienie swojego paska; stoi też jako wypełnienie paska zdrowia w wierszu ciała, na torze w `highlight`, z co najmniej 3:1 wobec toru przy pełnym kryciu; stoi też jako ramka karty postaci w Siedzibie i kropka „●” przed linią tego, co postać robi, na tej karcie i w karcie nagłówka ekranu Postać, dopóki postać jest na mapie, w pętli zarobkowej albo w przejściu ręcznym — kropka postaci w obozie stoi w `text-secondary`, a karta takiej postaci nie ma zielonej ramki; ramka mówi o stanie postaci, nie o tekście na karcie. | —          | D-39     |
| `warning`         | text       | Uwaga: coś się nie wykona albo nie jest zapisane, także błędny wpis w polu i „żadna reguła nie pasuje — postać stanie” w wierszu „Potem”; stoi też jako pasek stanu reguły programu, której warunek jest spełniony, ale która nie może ruszyć.                                                                                                                               | —          | D-39     |
| `danger`          | text       | Grozi utrata postaci, postępu albo danych, także „marznie” i „głoduje” pod temperaturą i pod sytością w wierszu ciała i liczba wartości wiersza ciała poniżej jej progu, zdrowia poniżej 35 też; stoi też jako strefa przegrzania na skali temperatury w wierszu ciała, z co najmniej 3:1 wobec `panel`.                                                                                                                                                                                                                                                       | —          | D-39     |
| `discovery`       | text       | Odkryto coś nowego; stoi też jako ramka plakietki odkrycia w scenie.                                                                                                                                                                                                                                                                                                         | —          | D-39     |
| `player-change`   | text       | To zrobił gracz.                                                                                                                                                                                                                                                                                                                                                             | —          | D-39     |
| `character`       | other      | Tu jest postać i tu właśnie idzie; cel kroku odróżnia kształt — cienka linia przerywana zamiast grubej ciągłej — nigdy kolor.                                                                                                                                                                                                                                                | —          | D-41     |
| `tile-hidden`     | other      | Tego miejsca jeszcze nie znasz.                                                                                                                                                                                                                                                                                                                                              | —          | D-41     |
| `tile-revealed`   | other      | To miejsce znasz; ikony mówią, co tu leży.                                                                                                                                                                                                                                                                                                                                   | —          | D-41     |
| `tile-edge`       | other      | Granica między kafelkami, nieodsłoniętymi i odsłoniętymi.                                                                                                                                                                                                                                                                                                                    | —          | D-41     |
| `link-highlight`  | other      | Ten kafelek i ten wiersz listy odsłoniętych kafelków to to samo miejsce.                                                                                                                                                                                                                                                                                                     | —          | D-41     |
| `depleted`        | other      | Tego, co tu było, już nie ma.                                                                                                                                                                                                                                                                                                                                                | —          | D-41     |
| `focus`           | other      | Tu jesteś, obsługując grę klawiaturą.                                                                                                                                                                                                                                                                                                                                        | —          | D-41     |
| `satiety-fill`    | other      | Tyle sytości ma postać: wypełnienie paska sytości w wierszu ciała, na torze w `highlight`, z co najmniej 3:1 wobec toru przy pełnym kryciu; pomarańcz własny, bo `warning` nie stoi w żadnym pasku wiersza ciała.                                                                                                                                                            | —          | D-39     |
| `chill-zone`      | other      | Przy tej temperaturze ciało jest wychłodzone: strefa wychłodzenia na skali temperatury w wierszu ciała, z co najmniej 3:1 wobec `panel`; stoi też jako ramka przycisku komórki temperatury, dopóki nic postaci nie grzeje, a jej mapa jest zimniejsza od jej ciała — ramka mówi wtedy o tym, co działa na postać, nie o tekście w komórce.                                                                                   | —          | D-40 · D-39 |
| `safe-zone`       | other      | Przy tej temperaturze ciało jest bezpieczne: strefa bezpieczna na skali temperatury w wierszu ciała, neutralna szarość, z co najmniej 3:1 wobec `panel`.                                                                                                                                                                                                                     | —          | D-40     |
| `scale-marker`    | other      | Tu stoi wartość na swojej skali: ciemne boki kreski temperatury teraz na skali temperatury w wierszu ciała, z co najmniej 3:1 wobec każdej strefy; między nimi stoi jasny środek kreski w `text-strong`.                                                                                                                                                                                                                                  | —          | D-40     |
| `warming-frame`   | other      | Coś grzeje postać: bursztynowa ramka przycisku komórki temperatury w wierszu ciała, dopóki na polu postaci coś się pali albo trwa Otulina, z co najmniej 3:1 wobec `panel`; ramka mówi o tym, co działa na postać, nie o tekście w komórce, i nie bierze jego koloru.                                                                                                                              | —          | D-39     |

Tabela nie trzyma wartości: wartości ról stoją w pliku tokenów, który wskazuje
Where in code.

## Rules

### Each role in its meaning

- **Decision:** D-39 · D-40 · D-41 · D-42 · D-499
- **Invariant:** none
- **Good:** Komunikat o błędnym wpisie pod polem liczby napisany w `warning`.
- **Bad:** Komunikat o błędnym wpisie w polu napisany w `danger`, bo wygląda groźniej.

Ekran używa każdej roli tylko w znaczeniu, które daje jej decyzja z tabeli
Roles. Nowe albo zmienione znaczenie roli to nowa albo zmieniona decyzja,
zatwierdzona przed kodem, który go używa; ta sama zmiana dostosowuje tabelę
Roles, a jej autor znajduje wiersze po identyfikatorze decyzji. Przegląd każdej
zmiany plików `browser-view` czyta użyte role wobec ich decyzji.

### Every background with its text

- **Decision:** D-38 · D-274 · D-499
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
samo razem zapisuje się wypełnienie w `accent` i tekst na nim: element, który
dostaje tło `accent` i niesie tekst, jak główny przycisk, dostaje kolor tekstu
`on-accent` i żadnej innej roli (D-274, D-499). `accent` i `on-accent` są
w tabeli rodzaju `other`, bo trzymają inne pary niż tła i teksty wyżej:
`accent` jako tekst stoi tylko na `page`, `panel` i `highlight`, a `on-accent`
jako tekst tylko na `accent` (D-42). Tor włączonego przełącznika ustawienia
w `accent` nie niesie tekstu, a gałka w `on-accent` na nim nie jest tekstem.
Wartości każdej pary trzyma w kodzie reguła Contrast of every pair. Przegląd
zmiany tabeli Roles czyta każde tło z jego tekstem. Tor paska postępu nad głową
postaci (`highlight`)
nie ma tekstu i kod nie ustawia na nim żadnej roli tekstu. Tor paska wymagania
warunku mapy w nagłówku (`highlight`) też nie ma tekstu: jego wypełnienie
w `text` nie jest tekstem, a nazwa i liczby wymagania stoją obok paska (D-40,
D-133). Tor paska wprawy drzewa na ekranie Postać nie jest tłem: stoi
w `text-disabled`, a jego wypełnienie w `text`, i żadne z nich nie jest tekstem;
poziom, liczby i punkty drzewa stoją obok paska (D-40, D-199). Ta reguła nie mówi, czy któryś z tych torów potrzebuje
roli tekstu.

### No value in place of a design token

- **Decision:** D-43 · D-46 · D-48 · D-349 · D-389 · D-445 · D-446 · D-272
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
ma tekstu — nad głową postaci, na plakietce ikony lecącej do maga, na każdej plakietce odkrycia w scenie
i na rysunku mapy — stoi w `text-strong` (D-43).

Czcionki interfejsu to Geist i Geist Mono z plików produktu (D-46): tekst gry
idzie stosem Geist, kronika i zegar przejścia stosem Geist Mono.

Test niezmiennika przeszukuje tekst plików części. Wartości, której tekst pliku
nie pokazuje — koloru składanego w TypeScripcie z liczb i wpisywanego do stylu —
pilnuje przegląd zmiany (D-43).

Wyjątki ze sceny przepuszcza test `browser-view-token-values`, bo żaden z nich
nie jest kolorem, nazwą czcionki ani wartością w `px`, `rem` lub `em` spoza
wymiarów układu, a to test czyta: geometria i położenia obrazków stoją w TypeScripcie
(`src/browser/view/scene.tsx`, `src/browser/view/scene-picture.ts`) jako procenty
kadru; rozmiar ikony w plakietce jest wymiarem układu, który stoi w `src/browser/run-screen.css`,
w rozmiarze własnym, niezależnym od rozmiaru sceny, więc ten sam przy obu rozmiarach sceny (D-349). Geometria obozu w Siedzibie — rozmiary jego obrazków, odstępy i położenia —
stoi w TypeScripcie (`src/browser/view/camp.tsx`, `src/browser/view/camp-picture.ts`) jako liczby pikseli
obrazka razy rozmiar piksela obrazka, wpisane w style elementów, a jej liczby w danych gry, w
`src/browser/sim/data/scene.ts`; arkusz stylów obozu nie wpisuje żadnej długości obrazka (D-349, D-389).
Tak samo ludzik na ekranie Postać: rozmiar jego pola i położenie arkusza stoją w TypeScripcie
(`src/browser/view/character-figure.tsx`) jako liczby pikseli obrazka razy rozmiar piksela obrazka, a pole
w danych gry, w `src/browser/sim/data/scene.ts`; arkusz stylów ekranu nie wpisuje długości obrazka (D-445).
Geometria pasa krainy na ekranie Mapy — obraz krainy w dwukrotnym powiększeniu pikseli, 1344 × 200 px, nigdy
w skali ułamkowej (D-389), i położenia kółek zygzaka na ścieżce, ich odstępy i wysokości, 36 % i 62 %
wysokości pasa — stoi w TypeScripcie widoku pasa, nie w arkuszu: rozmiar obrazu jako liczby pikseli obrazka
razy rozmiar piksela obrazka, położenia kółek jako liczby pikseli i procenty wysokości pasa, wpisane w style
elementów; arkusz ekranu nie wpisuje żadnej długości obrazu krainy (reguła The screen Mapy, D-43, D-272).
Obrazek postaci na jej karcie w Siedzibie, w karcie nagłówka ekranu Postać i na jej kafelku w karcie
„Wyślij na wyprawę” tego wyjątku nie ma: pole
obrazka, rozmiar, w jakim rysowany jest arkusz stania, i jego przesunięcie w polu, które pokazuje część
klatki w skali ułamkowej (D-446; na kafelku pole 40 px, arkusz 240 × 60 px i przesunięcie −10 px i −20 px, jak rysuje je makieta,
D-272), są tokenami `src/browser/tokens.css` (`--portrait-card-*`, `--portrait-head-*` i tokeny kafelka), każdy z nazwanym źródłem, a czyta je arkusz części, `src/browser/character-portrait.css`;
`src/browser/view/character-portrait.tsx` nie wpisuje żadnej liczby, a nazwę pliku arkusza stania i jego
klatkę 64 px bierze z danych gry, z `src/browser/sim/data/scene.ts`, które część czyta i nie zmienia
(D-446, D-272, D-43).
Ten przewodnik nie wymienia w liście wartości dwóch rzeczy, które scena
ma w tym samym pliku stylów: czasów ruchu sceny (klatek, dojścia maga, paska, lotu ikony, kurzu, powrotu odcienia i efektów odkrycia, śmierci i rozwiązania) oraz dwóch
filtrów szarości, pauzy i martwego maga z wygasłym ogniskiem. Ich wartości stoją w regułach
sceny w `src/browser/run-screen.css`, a źródła w komentarzach przy tych regułach; geometria szronu stoi w
TypeScripcie jako grubość w pikselach obrazu sceny i jako procenty kadru, a okresy jego zębów i
kryształków w regułach szronu. D-43 ich też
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
`:focus-visible` i jej selektor zostają bez zmiany.

Nowa kontrolka albo nowy link pokazuje fokus bez żadnego dodatku. Kontrolka,
która potrzebowałaby innej obwódki, wymaga zmiany D-47. Obwódkę wyłączoną
w nietypowy sposób łapie dopiero przegląd. Reguła trzyma kryterium WCAG 2.2
2.4.7 Focus Visible, jedno z czterech, które interfejs przyjmuje (D-42).

### Contrast of every pair

- **Decision:** D-39 · D-40 · D-41 · D-42 · D-499 · D-325
- **Invariant:** design-token-contrast
- **Good:** Nowa wartość `text-label` w pliku tokenów ma co najmniej 4,5:1 na `page`, `panel`, `highlight`, `rule-winning` i `rule-running`.
- **Bad:** Jaśniejsza wartość `tile-hidden`, przy której `tile-revealed` ma wobec niej mniej niż 3:1.

Kontrast każdej pary liczy się z wartości pliku tokenów według definicji
współczynnika kontrastu z WCAG 2.2 (D-42):

- każda rola rodzaju `text` poza `text-disabled`, kolory sygnałowe także, ma
  co najmniej 4,5:1 na `page`, `panel`, `highlight`, `rule-winning`
  i `rule-running`;
- `accent` ma co najmniej 4,5:1 na `page`, `panel` i `highlight`, co trzyma
  każde jego użycie: tekst, linię, ramkę i wypełnienie (D-42);
- `on-accent`, tekst na wypełnieniu głównego przycisku, ma co najmniej 4,5:1 na
  `accent`; gałka włączonego przełącznika ustawienia w `on-accent` potrzebuje
  wobec toru w `accent` 3:1, co ta para już daje (D-40, D-42);
- przełącznik ustawienia rozpoznaje się dla kryterium 1.4.11 po ramce, a jego
  stan po gałce wobec toru i, gdy jest włączony, po wypełnieniu toru w `accent`:
  gałka wyłączonego w `text-secondary` ma co najmniej 3:1 wobec toru
  w `text-disabled` — para osobna — a sam tor wyłączonego progu wobec tła nie ma
  (D-42);
- wypełnienie paska postępu nad głową postaci, `positive` na torze w `highlight`,
  nie dokłada pary ani progu: reguła sceny wymaga dla niego co najmniej 3:1
  wobec toru (D-39), a `positive` ma już 4,5:1 na `highlight` z pierwszego
  punktu;
- ramka plakietki odkrycia w scenie, `discovery` na `panel`, nie dokłada pary
  ani progu: reguła sceny wymaga dla niej co najmniej 3:1 wobec `panel` (D-39,
  D-42), a `discovery` ma już 4,5:1 na `panel` z pierwszego punktu;
- zielona ramka karty postaci w Siedzibie, której postać jest na mapie, w pętli
  zarobkowej albo w przejściu ręcznym, `positive`, nie dokłada pary
  ani progu: D-42 wymaga dla niej co najmniej 3:1 wobec barw, których dotyka —
  `panel` karty zakładki, bo karta postaci nie ma własnego tła, i `highlight`
  pod kursorem — a `positive` ma już 4,5:1 na obu z pierwszego punktu (D-39,
  D-42);
- `text-disabled` nie ma progu jako tekst; jako tor paska wprawy drzewa na
  ekranie Postać ma co najmniej 2:1 wobec `page`, `panel` i `highlight` — pary
  osobne, próg własny produktu, nie kryterium WCAG, żeby tor nie zlał się z tłem,
  na którym stoi: z `page`, bo treść zakładki nie ma karty, z `highlight` pod
  kursorem i z `panel`; `text-disabled` ma 2,54:1 na `page`, 2,36:1 na `panel`
  i 2,09:1 na `highlight`, liczone z `src/browser/tokens.css`; tekstu w `text-disabled` ten
  próg nie dotyczy (D-42, D-40);
- `control-border` i `focus` mają co najmniej 3:1 na `page`, `panel`,
  `highlight`, `rule-winning` i `rule-running`;
- ramka bloku, który leży nad ekranem, w `accent` — ramki podpowiedzi
  samouczka, okna reguły i okna grupy, menu „Konto”, okna końca przejścia,
  okienka i arkusza szczegółów przedmiotu, objaśnienia plakietki wskrzeszeń
  i okna „Autorzy grafiki” — ma
  co najmniej 3:1 wobec kolorów, których dotyka (D-40, D-42): na `page`, `panel`
  i `highlight` daje to para `accent`, a wierszy na `rule-winning`
  i `rule-running` pod dolną krawędzią okna reguły żadna para testu z `accent`
  nie wymienia, więc przy zmianie jednej z tych wartości sprawdza je przegląd.
  Okienko i arkusz szczegółów przedmiotu, objaśnienie plakietki i okno „Autorzy
  grafiki” nie rzucają cienia, a pod arkuszem na telefonie ekran nie jest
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
  (D-39, D-40, D-42);
- `scale-marker`, ciemne boki kreski temperatury teraz, ma co najmniej 3:1
  wobec każdej z trzech stref (D-40, D-42); jasny środek kreski w `text-strong`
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

- **Decision:** D-38 · D-44 · D-265 · D-173 · D-97 · D-222 · D-274 · D-275 · D-276 · D-279 · D-285 · D-288 · D-289 · D-291 · D-39 · D-40 · D-43 · D-47 · D-401 · D-402 · D-411 · D-323 · D-329 · D-439 · D-337 · D-450 · D-461 · D-482 · D-486 · D-42 · D-499 · D-500 · D-501 · D-296 · D-396 · D-217 · D-503 · D-505 · D-287
- **Invariant:** none
- **Good:** Pole liczby z błędnym wpisem pokazuje ramkę i komunikat pod polem w `warning`; główny przycisk formularza czekającego na serwer jest wyłączony i pokazuje „Logowanie…”, a przycisk „Wyślij ponownie” czekający na serwer — „Wysyłanie…”; przycisk „Oceń na 12 ziarnach” na czas liczenia oceny wyłączony i z napisem „Oceniam…”, choć na serwer nie czeka; zdanie po prośbie o odnośnik stoi pod formularzem w `text` z belką po lewej w kolorze tego zdania; kafelek pustego miejsca wyposażenia pokazuje bladą nazwę miejsca w `text-label`, a wybrany ma ramkę w `selected`; „✕” ramki podpowiedzi pod kursorem dostaje tło `highlight`, a ramka się nie zmienia; główny przycisk pod kursorem zachowuje wypełnienie i podkreśla tekst.
- **Bad:** Lista wyboru bez pozycji, która na stronie wszystkich stanów nie ma ani próbki stanu pustego, ani powodu, że stan nie dotyczy; główny przycisk, który pod kursorem dostaje tło `highlight`.

Wspólne kontrolki stoją w `src/browser/view/controls/`, a ekrany budują z nich
swoje kontrolki (D-44). Każda wspólna kontrolka ma stany default, hover,
visible focus, disabled, error, empty i loading; każdy stoi na stronie
wszystkich stanów albo jest oznaczony jako niedotyczący, z powodem. Wygląd
stanów:

- default — kontrolka nie ma własnego tła, widać tło pod nią; tekst w `text`,
  ramka w `control-border`. Własne wypełnienie, w `accent`, mają tylko główny
  przycisk i tor włączonego przełącznika ustawienia; własne tło, w `highlight`,
  mają stale trzy rodzaje przycisku, które stoją na swojej karcie jako rzecz
  wyodrębniona: kafelek miejsca wyposażenia, kafel przedmiotu i przycisk objaśnienia
  (D-40);
- hover — tło `highlight` (D-40), ramka i rola tekstu bez zmiany; trzy rodzaje
  ze stałym tłem `highlight` pod kursorem nie zmieniają niczego, ani tła, ani
  ramki;
- visible focus — obwódka z reguły Visible focus, odsunięta od kontrolki
  o `--focus-offset`, więc nie dotyka bursztynu;
- disabled — tekst w `text-disabled`; główny przycisk i akcja sekcji tracą
  akcent i wyglądają jak każdy wyłączony przycisk;
- error — w polach przyjmujących wpis ramka i komunikat pod polem w `warning`;
- empty — w listach i polach: lista bez pozycji, puste pole z podpowiedzią
  w `text-label`;
- loading — dotyczy kontrolki, która czeka na odpowiedź serwera (D-44):
  przycisk jest wyłączony, a jego tekst stoi w `text-disabled`; przycisk
  wysyłający formularz zmienia napis na „Logowanie…”, „Zakładanie
  konta…”, „Wysyłanie…” (przycisk „Wyślij odnośnik” formularza „Nie pamiętam
  hasła”) albo „Ustawianie…” (przycisk „Ustaw hasło” formularza „Ustaw nowe
  hasło”) zależnie od formularza, a pola tego formularza są wyłączone, więc
  też mają tekst w `text-disabled`; przycisk „Wyślij ponownie” w menu „Konto”,
  który nie wysyła formularza, zmienia napis na „Wysyłanie…”, a przycisk
  „Wyloguj” w tym menu czekający na zapis i na koniec sesji — na
  „Wylogowywanie…” (D-97); menu stoi wtedy otwarte (D-285); przycisk „Wciągnij
  programy z poprzedniego zapisu” na ekranie Programy, czekający na odpowiedź
  serwera, zmienia napis na „Wciąganie…” (D-44, D-401), a przycisk niszczący
  „Zacznij od zera”, czekający na odpowiedź na reset, jest wyłączony i zachowuje
  napis (D-44, D-402); tak samo przycisk „Zablokuj” z listy kont, czekający na odpowiedź serwera (D-411).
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
  „Usuń z regułami” (D-296), „Usuń warunek” i „Usuń nawias” pola „Warunek”
  (D-288), „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj”,
  „Zacznij od zera” (D-44, D-402) i „Zablokuj” na liście kont (D-411), oraz
  „Odrzuć” pytania „Zapisać, odrzucić, wrócić?” (D-173, D-44). „Restart” nim nie
  jest: to zwykły przycisk (D-44, D-311). Przycisk wybrany w grupie ma ramkę
  w `selected` i tekst w `text-strong` (D-40); ten wygląd zachowują przyciski
  tempa (D-276). Loading dotyczy zwykłego przycisku, który czeka na odpowiedź
  serwera, i przycisku niszczącego „Zacznij od zera”, który czeka na odpowiedź na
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
  — przycisk przerywany (D-44), dziś zamknięte „+ nowa postać” po kartach zakładki „Drużyna” Siedziby: error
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
  w `text-label`, a w `accent`, gdy licznik zaprasza do działania. Pod kursorem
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
  zmiany. W nagłówku grupy reguł zwijak stoi pierwszy, przed uchwytem, w obu
  układach, i tylko on zwija: nagłówek bierze `highlight` pod kursorem, a
  kliknięcie poza zwijakiem otwiera okno grupy (D-296). Visible focus — obwódka
  na zwijaku; klawiatura zatrzymuje się w wierszu tylko na nim, a `aria-expanded`
  mówi, czy to, co zwija, stoi otwarte. Disabled, error, empty i loading nie
  dotyczą: zwijak nie ma wpisu ani listy, nie czeka na serwer i żaden stan gry go
  nie wyłącza. Obrót przy systemowym ustawieniu ograniczonego ruchu stoi od razu.
  Zwijak stoi przy każdym zwijaniu: wierszy drzew na ekranie Postać i w Wiedzy,
  grup reguł, sekcji „Plan wyprawy” (D-180) i sekcji „Autorzy grafiki” (D-27);
  ekran Mapy zwijaka nie ma (reguła The screen Mapy). Żadne z nich nie stoi jako goły znak „▸”
  albo „▾” ani jako znacznik elementu `details`, a wybór, który otwiera swoje
  pozycje, jak „zmień ▾”, zachowuje swój znak. „Autorzy
  grafiki” to podpis wiersza zwijaka w `text-secondary` drobnym pismem, bez belki
  i bez karty; sekcją jest to, co zwijak rozwija. Powód odstępstwa: pod kursorem
  odpowiada cały wiersz, nie sam przycisk.
- Przełącznik ustawienia (D-501), wspólna kontrolka w
  `src/browser/view/controls/`, taka jak „Opisy” okna reguły i okna grupy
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
- `src/browser/view/controls/react-select-list.tsx`
  — lista wyboru: error nie
  dotyczy, bo lista podaje tylko poprawne pozycje; loading nie dotyczy, bo
  żaden formularz czekający na serwer jej nie ma.
- `src/browser/view/controls/react-number-field.tsx`
  — pole liczby: loading nie
  dotyczy, bo żaden formularz czekający na serwer go nie ma.
- `src/browser/view/controls/react-pick-cell.tsx`
  — komórka wyboru, czyli jedna
  pozycja wyboru w oknie reguły (D-288, D-44): default — ramka w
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
  stawia w niej przełącznik „Opisy” okna reguły (D-486), ma go pod nazwą, w osobnej linii, w
  `text-secondary` w rozmiarze szczegółu, łamany między słowami, a w słowie tylko tam, gdzie samo
  słowo jest szersze od komórki; w komórce wyszarzonej opis stoi między nazwą a powodem i zostaje
  w `text-secondary`, bo gracz czyta go przed wyborem, a `text-disabled` nie ma progu kontrastu
  (D-42). Opis nie należy do dostępnej nazwy przycisku: jest jego opisem (`aria-describedby`), a
  powód należy do nazwy, jak dotąd, więc czytnik ekranu podaje najpierw nazwę każdej komórki.
  Kafelek postaci w karcie „Wyślij na wyprawę” to ta sama komórka w wyglądzie kafelka: jego stany
  podaje reguła The screen Mapy (D-329, D-505), a stoi stale na tle `highlight` i pod kursorem nie
  zmienia ani tła, ani ramki (D-40), czym odchodzi od hover komórki w oknie reguły.
- `src/browser/view/controls/react-button.tsx`
  — przycisk komórki wiersza ciała, rodzaj `value-cell` (D-44, D-337, D-450): default — bez
  własnego tła, ramka w `control-border`, nazwa wartości w `text-label`, jej liczba w `text`,
  dopisek w `text-secondary`; ramka komórki temperatury ma kolor tego, co działa na postać (reguła
  The body row of a map run). Hover — nie tło `highlight`, jak u każdego innego przycisku, tylko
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
  w `text-strong`, bo obok niej nie ma tekstu (D-43). Hover — bez zmiany tła i ramki, ani
  jaśniejszego tła, ani jaśniejszej ramki: tło `highlight` stoi w nim już w spoczynku i kontrolka
  na takim tle nie zmienia go pod kursorem (D-40), więc odchodzi od hover zwykłego przycisku, choć
  z innego powodu niż komórka wiersza ciała, której tło zlałoby się z torem paska. Visible focus — obwódka z reguły Visible focus. Wybrany w swojej
  grupie — ramka w `selected`, jak wybrana komórka wyboru, i `aria-pressed`, a treść w tej samej
  roli co niewybranego; wybrany jest najwyżej jeden kafelek grupy. Disabled — treść w
  `text-disabled`, ramka w `control-border`, jak u każdego wyłączonego przycisku. Empty —
  kafelek miejsca, które nic nie trzyma: pusta jest treść kafelka, nie lista, więc stan to
  blada nazwa miejsca w `text-label` zamiast ikony, jak puste pole z podpowiedzią w `text-label`.
  Error nie dotyczy, bo kafelek nie ma wpisu; loading nie dotyczy, bo kafelek nie czeka na
  serwer, a kontrolka tego rodzaju nie ma tekstu oczekiwania. Powód odstępstwa: wspólny
  przycisk ma sam tekst i nie ma własnego tła, a kafelek ma kształt kwadratu, stałe tło
  i treść, którą jest ikona albo nazwa,
  więc jego stany stoją tu osobno, a nie wynikają z postaci zwykłego przycisku. Cel dotyku
  w układzie telefonu trzyma jak każdy przycisk, kwadratem o obu bokach co najmniej
  `--touch-target-min`.
- `src/browser/view/controls/react-button.tsx`
  — kafel przedmiotu, `kind: "item-tile"`, rodzaj wspólnego przycisku (D-44, D-503): kwadrat,
  który niesie ikonę przedmiotu, a przy przedmiocie liczonym w sztukach liczbę sztuk w prawym
  dolnym rogu. Default — stale na tle `highlight`, jako rzecz wyodrębniona na swojej karcie,
  ramka w `control-border`, ikona rysowana maską w `text-strong`, bo obok niej nie ma tekstu
  (D-43), a liczba w rogu w `text-strong`. Hover — bez zmiany tła i ramki, bez jaśniejszej
  ramki (D-40): tło `highlight` stoi w nim już w spoczynku. Dopóki stoją szczegóły przedmiotu,
  którego jest kafel, kafel ma ramkę w `accent`, nie w `selected`, bo `selected` znaczy wartość
  wybraną w ustawieniu, a ramkę albo belkę tego, czego szczegóły stoją otwarte, daje `accent`
  (D-40, D-499). Visible focus — obwódka z reguły Visible focus. Disabled — treść w
  `text-disabled`, ramka w `control-border`, jak u każdego wyłączonego przycisku. Error nie
  dotyczy, bo kafel nie ma wpisu; empty nie dotyczy, bo kafel jest jednym przedmiotem, nie
  listą, a siatka bez przedmiotów nie ma kafli; loading nie dotyczy, bo kafel nie czeka na
  serwer, a kontrolka tego rodzaju nie ma tekstu oczekiwania. Powód odstępstwa: wspólny
  przycisk ma sam tekst i nie ma własnego tła, a kafel ma kształt kwadratu, stałe tło i treść,
  którą jest ikona z liczbą, więc jego stany stoją tu osobno. Cel dotyku w układzie telefonu
  trzyma jak każdy przycisk, kwadratem o obu bokach co najmniej `--touch-target-min`.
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
  `text-disabled`, jak u każdego wyłączonego przycisku. Error nie dotyczy, bo przycisk nie ma
  wpisu; empty nie dotyczy, bo nie ma listy ani pozycji; loading nie dotyczy, bo nie czeka na
  serwer. Powód odstępstwa: wspólny przycisk jest prostokątem 40 px bez własnego tła, a przycisk
  objaśnienia to pigułka o w pełni zaokrąglonych końcach ze stałym tłem. Cel dotyku w układzie
  telefonu trzyma jak każdy przycisk.
- `src/browser/view/controls/react-hint.tsx`
  — ramka podpowiedzi samouczka (D-44, D-482; reguła Hints of the tutorial) — wspólna kontrolka,
  której samej się nie klika: jedyną kontrolką w niej jest „✕”, zwykły wspólny przycisk bez ramki
  i bez bocznego odstępu, wysoki jak zwykły przycisk i co najmniej tak szeroki, jak wysoki.
  Default, w spoczynku — tło `panel`, tekst
  w `text`, ramka w `accent` (D-40), a poza krokiem samouczka, który przyciemnia ekran, bez
  cienia, bo cień przyciemniłby tekst, który zostaje pod ręką, poniżej progu
  D-42. Hover — „✕” pod kursorem dostaje tło `highlight`, jak każdy zwykły
  przycisk, a ramka i tekst zostają bez zmiany. Visible focus — obwódka z reguły Visible focus na
  „✕”; ramka fokusu nie bierze. Disabled — „✕” jest poza zasięgiem klawiatury i myszy, gdy okno reguły
  albo grupy reguł zakrywa go w całości (D-482): wtedy nie jest widoczny i nie ma wyglądu wyłączenia —
  jest poza zasięgiem, nie wyłączony, więc tekst w `text-disabled` go nie obejmuje; zakryty tylko
  w części zostaje w zasięgu w zwykłym wyglądzie. Sama ramka nie jest przyciskiem i nie ma stanu wyłączenia;
  error nie dotyczy, bo ramka nie ma wpisu; empty nie dotyczy, bo ramka nie stoi bez tekstu i nie
  ma listy; loading nie dotyczy, bo ramka nie czeka na serwer. W układzie telefonu ramka ma
  szerokość swojego obszaru, tekst łamie się w niej, a „✕” trzyma cel dotyku `--touch-target-min`.
  Powód odstępstwa: ramka nie jest przyciskiem ani polem, więc jej stany nie wynikają z postaci
  żadnej z kontrolek wyżej.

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

### A stylesheet of its own for each screen and each shared part

- **Decision:** D-421 · D-408 · D-28 · D-282 · D-396
- **Invariant:** none
- **Good:** Nowy ekran z plikiem `.css` leżącym wprost w `src/browser/` i z własnym `<link>` w `src/browser/index.html`; reguły części, której używają dwa ekrany, w pliku tej części, a nie w arkuszu jednego z nich.
- **Bad:** Reguły nowego ekranu dopisane na końcu `src/browser/styles.css` albo do arkusza innego ekranu; arkusz ekranu w podkatalogu `src/browser/`; strona wszystkich stanów z `<link>` do arkusza ekranu.

Każdy ekran i każda część, której używa kilka ekranów, ma własny arkusz: plik
`.css` leżący wprost w `src/browser/`, nie w podkatalogu, i własny znacznik
`<link>` w `src/browser/index.html`, po `/styles.css`. Nowy ekran dodaje oba
w tej samej zmianie, w której dodaje sam ekran (D-408); budowanie kopiuje plik
tak jak inne pliki tego rodzaju, więc nie dokładasz żadnego kroku budowania.
Plik zaczyna się komentarzem, który mówi, co zawiera, a wartości wyglądu czyta
z tokenów przez `var(--…)` (reguła No value in place of a design token).
Reguły ekranu piszesz w arkuszu tego ekranu, nigdy w `src/browser/styles.css`
ani w arkuszu innego ekranu; gdy tej samej reguły potrzebują dwa ekrany, część
wspólna dostaje własny plik, żaden ekran nie czyta arkusza drugiego. Arkusz
ekranu nie ustawia `outline` i nie powtarza reguły `:focus-visible` (reguła
Visible focus).

`src/browser/styles.css` trzyma to, co wspólne: reguły podstawowe, jedyną
regułę `:focus-visible`, pasek menu, wiersze zdań, wspólne kontrolki, kartę
sekcji z jej stosem i nagłówki sekcji i grup (reguła Section headings, group
headings and cards), wspólny układ ekranów (miejsce ekranów, czyli `.app-main`, `.screen` i `.screen-area`,
oraz kolumny ekranów Programy i Wiedza z ich `@media`) i reguły tego, co
strona wszystkich stanów rysuje poza kontrolkami. Trzyma też regułę, której
potrzebują elementy kilku ekranów, której nie da się podzielić bez zmiany jej
tekstu i która nie należy do żadnej części z własnym arkuszem — tak jak reguły
treści autorów grafiki, które nazywają złożoną sekcję na karcie logowania i okno
„Autorzy grafiki” na Siedzibie, należą do `src/browser/credits.css`: regułę, której lista selektorów nazywa klasy więcej
niż jednego ekranu, i regułę zdania, które rysuje kilka ekranów. Dziś to, poza
wymienionymi kolumnami, zdanie `trip-warning` i animacja klatek obrazków sceny
i obozu z jej `@keyframes`. Taka reguła stoi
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
  sceny — chłodny i ciepły odcień światła sceny z ich kryciami oraz wypełnienie, obrys
  i kryształki szronu — wybór Mariusza z tego podglądu, wariant A odcieni i wariant FA szronu,
  z datą wyboru, 2026-11-11; tę samą datę niesie komentarz przy regule powrotu odcienia, której
  wartość nie jest tokenem;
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
  a którą agent wybrał, oglądając zbudowaną grę w prawdziwej przeglądarce, i którą człowiek
  przyjął uwagą do prośby o scalenie, 2026-11-30 — dziś krycie rdzenia i krycie obrzeża
  poświaty Otulina, `--scene-otulina-glow-core-opacity` i `--scene-otulina-glow-rim-opacity`
  — komentarz `Source:` niesie wybór agenta („the agent's choice”) z zadaniem, które go
  zostawia, z datą wyboru i z zapisem, że wartość nie jest odczytana z żadnego miejsca
  (ani z gry loop, ani z jej kodu, ani z palety, ani z podglądu Mariusza), oraz nazwane
  zrzuty, na których wartość oglądano: repozytorium `github.com/mariusznazar/screenshots`,
  jego gałąź, commit i ścieżka każdego pliku. Samo „obejrzano w grze” bez zrzutów nie jest
  źródłem tego rodzaju; czy efekt z tą wartością wygląda dobrze, ocenia człowiek na tych
  zrzutach przy prośbie o scalenie, a próg kontrastu nie rozstrzyga (D-415);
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
zostawia mu tę wartość, i nazywa ją w prośbie o scalenie; w każdym innym przypadku nazywa
brakującą albo zmienianą wartość w prośbie i jej nie wybiera. Test sprawdza, że wpis jest, nie czy jest prawdziwy;
prawdziwość ocenia przegląd zmiany pliku tokenów.

### The kitchen-sink page

- **Decision:** D-38 · D-44 · D-45 · D-157 · D-269 · D-274 · D-276 · D-482 · D-486 · D-499 · D-500 · D-501 · D-503 · D-217
- **Invariant:** application-build-kitchen-sink
- **Good:** Strona zbudowana komendą `npm run kitchen-sink` i podawana tylko na komputerze dewelopera.
- **Bad:** Strona składa ręcznie stan gry i rysuje z niego mapę gry albo trafia do wyniku `npm run build`.

Strona wszystkich stanów to `src/browser/kitchen-sink/index.html` — kod
produktu, nie część tekstu styleguide'u. Buduje ją i otwiera lokalnie osobna
komenda `npm run kitchen-sink`; nic, co pisze `npm run build`, a to trafia na
serwer testowy, jej nie zawiera (D-45). Strona pokazuje każdą wspólną kontrolkę
w jej postaci React (D-269), w każdym stanie albo z powodem, dla którego stan
nie dotyczy — przycisk także jako główny i jako akcję sekcji (D-274), jako
zakładkę wybraną i niewybraną, także z licznikiem (D-276), w `positive` (D-44,
D-39), przerywany (D-44), jako kafel przedmiotu i jako przycisk objaśnienia
(D-44, D-503, D-217), każdy w swoich stanach, i jako zwijak zwinięty i otwarty (D-500), pasek
zakładek przewijany w bok (D-276), przełącznik ustawienia wyłączony (ustawienie
nie działa), włączony i nieaktywny (nie da się go użyć) (D-501), komórkę wyboru
także z opisem pod nazwą (D-486), przycisk niszczący z ramką w `danger`
w spoczynku, pod kursorem, przy fokusie i wyłączony, gdy czeka na serwer
(D-44, D-402) — ramkę podpowiedzi samouczka (D-44, D-482) na `panel` z ramką
w `accent` i z tekstem zmyślonym: w spoczynku, z „✕” pod kursorem i przy fokusie,
a przy pozostałych stanach z powodem, dla którego nie dotyczą (reguła States of
shared controls) — próbkę karty sekcji z nagłówkiem sekcji (`text-strong`,
rozmiar nagłówka sekcji, belka w `accent` po lewej) i z nagłówkiem grupy
wewnątrz niej (`text-strong`, rozmiar treści, bez belki, licznik
w `text-secondary`) — formularze
logowania i zakładania konta, „Nie pamiętam hasła” i „Ustaw nowe hasło”
czekające na serwer i ze zdaniem odmowy pod nimi oraz formularz „Nie pamiętam
hasła” ze zdaniem odpowiedzi na prośbę w `text` z belką (D-44),
część menu „Konto” dla niepotwierdzonego adresu (D-157) z przyciskiem „Wyślij
ponownie” czekającym na serwer („Wysyłanie…”) i ze zdaniem odmowy obok
przycisku, zbudowaną na stronie z postaci React wspólnych kontrolek (D-269)
(wszystko z wartościami zmyślonymi, bez stanu gry), każdą rolę
z tabeli Roles, `accent` i `on-accent` też, i próbki wyglądu kafelków w każdym stanie, narysowane rolami —
nigdy rysunek gry ze stanu gry (D-04, D-45). Nowa wspólna kontrolka, nowy stan
albo nowa rola trafia na stronę w tej samej zmianie.

Źródła strony stoją w `src/browser/kitchen-sink/`. Poza tym katalogiem strona
importuje tylko moduły, których używa gra; kod potrzebny tylko jej zostaje
w tym katalogu, w modułach obok jej modułu wejściowego, a nie w
`src/browser/view/`, gdzie trafiłby do wyniku `npm run build`.

### Two layouts and one threshold between them

- **Decision:** D-396 · D-280 · D-282 · D-421 · D-43 · D-349
- **Invariant:** none
- **Good:** Reguły układu telefonu ekranu Programy w bloku `@media (width < 1280px)` w arkuszu tego ekranu, z komentarzem „D-396”, po regułach układu komputera, które ten blok zmienia; ekran przejścia w układzie telefonu z trzema obszarami w jednej kolumnie — światem, programem i obszarem z zakładkami „Kronika” i „Teren” — w tej kolejności.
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
  a D-43 próg zwalnia. Obszaru 360 px nie ma w żadnym arkuszu: stoi tylko w skillu `loop2-play`
  i w tej regule.
- Poza progiem 1280 px nie ma żadnego innego progu szerokości w regule `@media`, z jednym
  wyjątkiem: progiem, przy którym scena w układzie telefonu przechodzi na większy rozmiar (reguła
  The scene of a map run, D-349). Warunek `prefers-reduced-motion` nie jest progiem szerokości.
  Warunek `hover: none` też nie jest progiem szerokości ani osobnym układem: bloki
  `@media (width < 1280px) and (hover: none)`, każdy w arkuszu, do którego należy element,
  zdejmują tło `highlight` spod kursora tam, gdzie urządzenie nie ma kursora, który najeżdża —
  kontrolkom, których tło w spoczynku jest przezroczyste, i wierszom: wierszowi reguły i nagłówkowi
  grupy w edytorze programu, „Teraz” i „Potem”, wierszowi listy map i listy programów oraz
  wierszowi zwijaka. Wiersz
  otwarty zostaje na `highlight`, a wiersz reguły, która wygrywa albo której czynność trwa, na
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
  rachunek rozmiaru sceny (reguła The scene of a map run).
- Tekst ma te same rozmiary w obu układach: treść, nagłówek sekcji, nazwy, napisy drobne
  i tytuł ekranu, który ma 24 px także w układzie telefonu. Układy różnią się wysokościami
  kontrolek (reguła Main button, secondary action and tab), nie pismem.
- Obszary ekranu stoją w jednej kolumnie, jeden pod drugim (D-282): ekran przejścia — świat,
  program i obszar z zakładkami „Kronika” i „Teren”, w tej kolejności (D-311); inny ekran, na
  przykład Mapy, Wiedza albo Postać — w kolejności, w jakiej obszary stoją w układzie komputera, od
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

- **Decision:** D-396 · D-276 · D-280 · D-349 · D-389 · D-331
- **Invariant:** none
- **Good:** Tabela odkrytych kafelków i lista kont ułożone tak, że mieszczą się w szerokości ramki przy obszarze strony 360 px: tekst zawija się w swojej kolumnie albo kolumny stają jedna pod drugą; napis komórki wyboru czynności łamie się w komórce; polana pasa obozu przycięta po bokach ramką pasa, która niczego nie przewija; pasek zakładek szerszy od swojej ramki, przewijany w niej w bok, gdy strona się nie przewija; pas krainy na ekranie Mapy z większą liczbą kółek, niż mieści jego ramka, przewijany w niej przeciągnięciem, gdy strona się nie przewija.
- **Bad:** Ramka, w której tabelę przeciąga się palcem w bok; napis wychodzący poza ramkę komórki albo przycisku; ekran szerszy od okna, który przewija stronę w bok; ramka z paskiem przewijania w poziomie, dodanym po to, żeby za szeroka treść się zmieściła; pas krainy, który zamiast przewijać się w swojej ramce rozszerza stronę.

W układzie telefonu każdy ekran mieści się w szerokości okna i nic nie przewija się w bok: ani
strona, ani ramka, w której stoi tabela, lista albo okno (D-396). Wyjątki są dwa: pasek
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

Sprawdza to pomiar z `.claude/skills/loop2-play/SKILL.md`: przy obszarze strony 360 px strona się nie
przewija w bok, a listy `contentWiderThanItsBox` i `outsideTheWindow` są puste. Pozycja na liście
jest znakiem, nie wyrokiem: obrazek sceny albo przycięty element może się na niej pokazać, a to, czy
napis wychodzi poza ramkę, rozstrzyga zrzut. Pasek zakładek, który przewija się w bok, i pas krainy
na ekranie Mapy mogą stać na pierwszej z tych list i są zgodne z regułą, o ile przewijają się
w swojej ramce, a strona zachowuje szerokość okna. Przegląd zmiany czyta każdy zmieniony ekran w tym
pomiarze.

### Everything is done by touch, and every control holds the touch target

- **Decision:** D-396 · D-44 · D-19 · D-288 · D-306 · D-296 · D-43 · D-47 · D-500
- **Invariant:** none
- **Good:** Strzałki „↑” i „↓” grupy reguł w jej nagłówku w układzie komputera i w jej oknie w układzie telefonu, uchwyt dla myszy obok; zaznaczenie wiersza tabeli odkrytych kafelków dotknięciem kafelka obok zaznaczenia najechaniem; przycisk niszczący w `danger` już w spoczynku; `min-height: var(--touch-target-min)` w bloku `@media (width < 1280px)` reguły wiersza listy, który jest odnośnikiem.
- **Bad:** Czynność, którą da się zrobić tylko przeciągnięciem myszą albo tylko po najechaniu kursorem; przycisk niższy albo węższy niż `--touch-target-min` w układzie telefonu; zwijak 40 px w nagłówku grupy reguł bez własnego pola 48 × 48 px; `min-height: 48px` wpisane zamiast tokenu; kontrolka bez swojego celu dotyku tylko dlatego, że jej reguła stoi w arkuszu ekranu, a nie we wspólnym.

W układzie telefonu wszystko, co gra oferuje, robi się dotykiem (D-396): logowanie, pisanie i
zmiana programu, puszczenie przejścia i pętli, odczyt raportu z powrotu, odbiór wprawy i kupno
gałęzi. Żadna czynność nie ma za jedyną drogę najechania kursorem ani przeciągania myszą.
Najechanie albo przeciągnięcie wolno zostawić w układzie komputera jako dodatek do drogi dotykiem:

- rysunek mapy: najechanie kursorem na kafelek zaznacza jego wiersz w tabeli odkrytych kafelków,
  a dotknięcie kafelka palcem zaznacza ten wiersz i trzyma zaznaczenie, aż dotknięcie gdzie indziej
  je zdejmie; kliknięcie myszą w kafelek niczego nie zmienia (D-19);
- reguły i grupy reguł: przesuwają się strzałkami „↑” i „↓” w każdym układzie — w układzie komputera
  stoją one w wierszu reguły i w nagłówku grupy, a w układzie telefonu w oknie reguły i w oknie grupy
  (reguła The window of a rule and of a rule group) — a uchwyt z linią „tu wyląduje” jest dla myszy
  komputera (D-288);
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
  swoimi przyciskami, a przyciski nie sięgają nad jego środek: dotknięcie środka wiersza
  reguły nie trafia w sąsiedni przycisk i nie zmienia programu (D-306, D-296; reguła
  Program editor). W układzie telefonu wiersz reguły nie ma przycisków, a nagłówek grupy ma tylko
  zwijak: strzałki i usuwanie stoją w oknie reguły i w oknie grupy, na jego dole, więc chybione
  dotknięcie obok wiersza niczego nie przesuwa ani nie usuwa (D-288).

Przegląd zmiany czyta każdą kontrolkę zmienionego ekranu wobec minimum, w pomiarze z
`.claude/skills/loop2-play/SKILL.md` (lista `controlsSmallerThan48`), i każdą czynność wobec
pytania, czy da się ją zrobić samym dotykiem.

### A change is checked in both layouts

- **Decision:** D-396 · D-331 · D-504
- **Invariant:** none
- **Good:** Zmiana ekranu Wiedza sprawdzona w Chromium przy obszarze strony 1280 × 720 px, bez dotyku, a potem przy 360 px w oknie wyższym niż szerokie, z dotykiem, z pomiarem, który nie zgłasza przewijania w bok, napisu poza ramką ani kontrolki mniejszej niż minimum; ekran Mapy sprawdzony tak samo, z pasem krainy, który pomiar może wymienić na liście treści szerszej od ramki, bo przewija się w swojej ramce, a strona zachowuje szerokość okna; usterka widziana przy 1100 px sprawdzona przy 1100 px.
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

- **Decision:** D-274 · D-275 · D-276 · D-277 · D-287 · D-311 · D-280 · D-281 · D-44 · D-39 · D-243 · D-329 · D-447 · D-499 · D-500 · D-501 · D-265 · D-396 · D-330 · D-27
- **Invariant:** none
- **Good:** „Zaloguj się” pod formularzem wypełniony `accent` z tekstem w `on-accent`; „Wybierz mapę →” w karcie nagłówka ekranu Postać w tym samym wyglądzie, 52 px wysokie z tekstem 17 px, a na karcie postaci w obozie w Siedzibie w tym samym wyglądzie w wysokości zwykłego przycisku; „Podejrzyj wyprawę” na karcie postaci w przejściu ręcznym zwykłym przyciskiem; „Kup” z tekstem i ramką w `accent`; „Wejdź jako Ala →” w karcie „Wyślij na wyprawę” przyciskiem głównym, a „Oceń na 12 ziarnach” i „Puść w pętlę” pod nim akcjami sekcji; „Restart” zwykłym przyciskiem; „Wróć do logowania” pod formularzem „Nie pamiętam hasła” zrobione wspólną akcją poboczną, a „Wyloguj” w menu „Konto” — zwykłym wspólnym przyciskiem; „Odbierz” przy wierszu raportu w Siedzibie przyciskiem w `positive`; „← Ala” na początku nagłówka ekranu przejścia jako odnośnik do `#/postac/1` w `text-strong`, bez podkreślenia, pod kursorem na `highlight`.
- **Bad:** „Usuń” reguły programu narysowane jako podkreślony tekst albo formularz z dwoma przyciskami głównymi; „Kup” wypełniony `accent`; „Oceń na 12 ziarnach” albo „Puść w pętlę” w głównym wyglądzie; „Wejdź” przy każdej postaci karty; „Pauza” wysoka na 52 px; mały przycisk na ekranie Siedziby; „Wybierz mapę →” na karcie postaci w Siedzibie zwykłym przyciskiem albo akcją sekcji, a „Podejrzyj wyprawę” w wyglądzie przycisku głównego; „← Ala” w nagłówku ekranu przejścia jako przycisk albo w ramce wspólnego przycisku.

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
  niezapisanych zmian kopii, „Wybierz mapę →” w karcie nagłówka ekranu Postać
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
- Akcją sekcji są „Kup” gałęzi, „+ reguła”, „+ dodaj grupę” oraz „Oceń na 12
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
  imienia (D-44; reguła The section „Drużyna” of Siedziba).
- Akcją poboczną (`kind: "secondary"`) jest działanie, które otwiera albo
  opuszcza stan formularza i stoi pod tym formularzem — dziś „Nie pamiętam
  hasła”, „Wróć do logowania” i „Anuluj” karty logowania oraz „Anuluj” pod polem
  otwartego kafelka „+ nowa postać”. Drugim rodzajem akcji pobocznej jest odnośnik
  „Autorzy grafiki”, który stoi sam jako ostatnia rzecz Siedziby, pod treścią
  zakładki, i otwiera okno nad ekranem z treścią sekcji autorów grafiki, w tekście
  w rozmiarze drobnym (D-275, D-27; reguła The section „Skrzynka” of Siedziba).
  Akcja poboczna zostaje przyciskiem, bo zmienia stan ekranu i nie ma adresu,
  nigdy odnośnikiem.

Wysokości w układzie komputera — każda wspólna kontrolka ma wysokość i odstępy,
które rysuje makieta miejsca, w którym stoi:

- zwykły przycisk i pole mają 40 px, także „Gotowe” edycji reguły, „Pauza”
  i „Restart”; boczny odstęp tekstu przycisku jest większy na ekranach Siedziba,
  Postać i Mapy niż na ekranie przejścia, w jego kolumnie programu i w Wiedzy;
- mały przycisk ma 32 px, tekst 13 px i mniejszy odstęp i stoi tylko w kolumnie
  programu ekranu przejścia, w edytorze programu na ekranie Programy i w oknie
  reguły i oknie grupy, także jako przycisk główny i akcja sekcji tam;
- przycisk z samym znakiem to kwadrat 32 × 32 px;
- zakładki mają 52 px na ekranach Siedziba, Mapy, Postać i Wiedza i 46 px na ekranie
  przejścia, przyciski tempa 36 px z tekstem 13 px, przełącznik ustawienia 32 px,
  a odnośnik „← Siedziba” 36 px;
- zakładka ma szerokość swojej nazwy i boczny odstęp, który rysuje makieta jej
  ekranu: 28 px na Siedzibie, 20 px na ekranie Postać i 16 px na ekranie
  przejścia, a na karcie logowania, której makiety nie rysują, tyle co na ekranie
  przejścia; odstęp inny niż 16 px ekran daje swojemu paskowi zakładek
  własnością `--tab-padding-inline` ze znakiem tokenu w swoim arkuszu (reguła
  Every value with its source), nie wspólny arkusz;
- lista wyboru ma 36 px w kolumnie programu, a wyszukiwarka i lista „Program”
  strony mapy 40 px;
- przełącznik „wszystkie / którykolwiek” i filtry kroniki to zaokrąglone pigułki
  z tekstem 12 px; wiersz warunku, komórka wyboru i pole liczby biorą wysokość od
  swojej treści i odstępów; wiersze programu rosną o kontrolki, które w nich stoją;
- zwijak ma 32 px;
- miejsce, którego makiety nie rysują, bierze rozmiary miejsca, do którego należy:
  edytor programu na ekranie Programy z sekcją „Plan wyprawy” — jak kolumna
  programu (mały przycisk, lista wyboru 36 px), a karta logowania, lista kont
  i ekrany oczekiwania — jak ekrany Siedziba, Postać, Mapy i Wiedza (pola 40 px,
  zakładki karty logowania 52 px);
- przycisk ze znakiem, którego makiety nie rysują, bierze rozmiar narysowanego
  przycisku ze znakiem z tego samego rodzaju miejsca: w kolumnie programu,
  w edytorze na ekranie Programy, także „↑” i „↓” „Planu wyprawy”, i w oknie
  reguły i oknie grupy — kwadrat 32 × 32 px; w blokach nad ekranem — „✕” okna
  końca przejścia i ramki podpowiedzi — wysokość zwykłego przycisku, bez ramki
  i bez bocznego odstępu, a szerokość co najmniej równa tej wysokości (40 × 40 px
  w układzie komputera, 48 × 48 px w układzie telefonu), jak „✕” okienka szczegółów
  przedmiotu w makiecie Siedziby; strona wszystkich stanów pokazuje go w tym rozmiarze.

W układzie telefonu każda kontrolka ma 48 px wysokości, także ta, którą makiety
rysują niżej: mały przycisk, kwadrat ze znakiem (48 × 48 px), przełącznik
ustawienia, przyciski tempa, zakładki ekranu przejścia, lista wyboru w kolumnie
programu, przełącznik „wszystkie / którykolwiek” i filtry kroniki, które z pigułek
stają się przyciskami, oraz wiersz warunku i komórka wyboru bez opisu. Mały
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
  światem na ekranie przejścia; otwarte okno reguły ich nie zastępuje (D-311). „Zakładka” znaczy
  w wytycznych wygląd: element, atrybut `aria-pressed` i klawiatura zostają jak
  przy przycisku wybranym w grupie — Tab przechodzi przez każdą, Enter albo
  Spacja przełącza — bez strzałek i bez ról zakładek (`role="tab"`). Grupa
  zaznacza wybraną zakładkę jak wybrany przycisk (`selected` przycisku
  `ReactButton`), a zakładki stoją w pasku zakładek, który zostaje u góry okna,
  gdy treść się przewija, a gdy się nie mieści, przewija się w bok. Zakładka może
  nieść pod nazwą licznik. Przyciski tempa (D-130) zostają przy wyglądzie
  przycisku wybranego w grupie.
- Pasek menu znaczy pozycję, na której jest gracz, tak jak wybraną zakładkę:
  tekst w `text-strong` i ta sama linia w `accent` u dołu (D-277) — nigdy
  zielenią, tłem ani ramką. Wygląd pozycji paska, menu „Konto” i pozycji listy
  programów podaje reguła Menu bar, the menu „Konto” and the list of programs.
- „← {imię postaci}” na początku nagłówka ekranu przejścia (D-280, D-311) jest
  odnośnikiem do ekranu Postać tej postaci, nie przyciskiem: ma adres (D-281),
  jak pozycja paska menu, a przyciskami nagłówka zostają „Pauza”, tempa,
  „Restart” i „Zakończ”. Stoi w miejscu samego imienia i wygląda jak imię:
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

- **Decision:** D-279 · D-39 · D-40 · D-274 · D-499 · D-149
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
w oknie reguły i oknie grupy także linia pod otwartym wierszem warunku. Tam,
gdzie jest gracz, i przy tym, co stoi otwarte, stoi w `accent`: linia wybranej
zakładki i bieżącej pozycji paska menu oraz belka wybranej pozycji listy
programów (D-40, D-279). Pasek stanu reguły programu i grupy
reguł (reguła Program editor) nie jest taką ramką ani belką: mówi o stanie reguły
i nie bierze koloru tekstu obok (D-39). Nie są nią linie nawiasu warunku w wierszu
reguły, w nagłówku grupy i w oknie: rysują kształt warunku i stoją w
`text-label`, jak słowa łączników obok, bo w `text`, o wartości `selected`, linia
nawiasu wyglądała jak linia otwartego w nim wiersza (D-40). Nie są nią też belka
po lewej nagłówka sekcji ani ramka bloku, który leży nad ekranem, jak ramka
podpowiedzi samouczka: obejmuje blok, a nie tekst w nim, i stoi w `accent`
(D-499, D-40). Nie są nią też, na ekranie Mapy, ramka kółka mapy — w `positive`
przy rozwiązanej, w `accent` przy tej, która czeka, w `divider` przy kłódce — i ramka
karty „Wyślij na wyprawę” w `accent`: każda obejmuje kółko albo kartę, nie tekst obok
(D-499, D-39, D-149; reguła The screen Mapy). Przegląd zmiany czyta kolor każdej takiej ramki i belki wobec
tekstu, przy którym stoi.

### A name typed by the player breaks in its row

- **Decision:** none
- **Invariant:** none
- **Good:** Imię postaci z samych liter, dłuższe od karty postaci w Siedzibie, łamie się w tej karcie i nie wychodzi poza nią; tak samo imię jako nagłówek karty nagłówka ekranu Postać, nazwa programu na liście Programy i adres konta w menu „Konto”.
- **Bad:** Długie imię bez spacji wypycha wiersz poza obszar ekranu albo jest ucięte, albo przewijane tylko dlatego, że nie ma w nim spacji.

Tekst, który wpisał gracz, taki jak imię postaci, nazwa albo adres konta, może
nie mieć spacji, więc wiersz, który go pokazuje, łamie go w swoim obrębie, a nie
przepuszcza poza siebie, nie ucina i nie przewija. Reguła dotyczy każdego
wiersza z takim tekstem, także nowego. Powód: wpis bez spacji nie ma gdzie się
złamać sam, więc bez tej reguły długie imię wypycha wiersz poza ekran.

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
- **Good:** Po „Zatrzymaj” przy postaci w pętli fokus zostaje w karcie tej postaci, na jej odnośniku, a w karcie nagłówka ekranu Postać przechodzi na „Wybierz mapę →”, które staje w miejscu „Zatrzymaj”; „✕” okna reguły, które stoi pod nagłówkiem zwiniętej grupy, oddaje fokus nagłówkowi tej grupy.
- **Bad:** Element z fokusem znika, a fokus ląduje na stronie, więc gracz z klawiaturą zaczyna ekran od góry.

Gdy element, który trzyma fokus, znika z ekranu — zamknięta karta, zamknięty
panel, wiersz albo przycisk, który po kliknięciu znika — ekran oddaje fokus
elementowi, który stoi w jego miejscu albo najbliżej niego, nigdy stronie. Powód:
fokus na stronie każe graczowi klawiatury przechodzić ekran od początku.

Kontener ekranu, na który strona przenosi fokus, dostaje go z `focusVisible: false`,
chyba że element, który trzymał fokus dotąd, pokazuje własną obwódkę (`:focus-visible`),
czyli klawiatura przeniosła fokus: wtedy zostaje reguła przeglądarki. Dzięki temu ekran
otwarty przez adres po przeładowaniu albo po kliknięciu nie ma obwódki wokół całej
powierzchni, a reguła Visible focus zostaje jedyną regułą obwódki (D-47).

### The menu bar stays in sight when the screen of a map run opens

- **Decision:** none
- **Invariant:** none
- **Good:** Po „Wejdź jako {imię} →” albo „Wejdź →” na stronie mapy i po „Wróć do przejścia” na pasku menu ekran przejścia otwiera się z paskiem menu w polu widzenia, a fokus klawiatury stoi na tym ekranie.
- **Bad:** Fokus przeniesiony na ekran przejścia przewija stronę, tak że pasek menu wychodzi nad górną krawędź okna.

Gdy otwiera się ekran przejścia, pasek menu stoi w polu widzenia: przeniesienie
fokusu klawiatury na ten ekran nie przewija strony. Powód: strona przewinięta
przy wejściu chowa pasek menu nad krawędzią okna, a z nim drogę do innych
ekranów.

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

### Section headings, group headings and cards

- **Decision:** D-499 · D-40 · D-43 · D-180 · D-27 · D-500 · D-276 · D-287 · D-325 · D-327 · D-329 · D-331
- **Invariant:** none
- **Good:** Karta „Zrozumienie” z nagłówkiem sekcji w `text-strong` z belką w `accent`, obok niego „{n} poznanych rzeczy” w `text-secondary`, a w niej nagłówek grupy „Czynności · 18” bez belki, z „· 18” w `text-secondary`; nagłówek krainy „Las” z belką w `accent`, obok niego „2 z 5 rozwiązanych” w `text-secondary`, nad jej pasem w własnej ramce; „Cel”, „Teren” i „Co tu jest” strony mapy każdy w swojej karcie, obok siebie albo jeden pod drugim, a karta „Wyślij na wyprawę” z nagłówkiem sekcji w ramce `accent`.
- **Bad:** Nagłówek sekcji w `text-label` albo bez belki; nagłówek grupy z belką albo we własnej karcie; karta w karcie, jak „Teren” obramowany wewnątrz karty „Cel”; pas krainy w karcie, która obejmuje jeszcze jego własną ramkę; „Program” w karcie „Wyślij na wyprawę” z belką jak nagłówek sekcji; belka w `accent` przy tytule ekranu albo przy „Autorzy grafiki”.

Ekran dzieli się na sekcje, a sekcja bywa podzielona na grupy. Nagłówek
sekcji, nagłówek grupy i tytuł wyglądają inaczej:

- Nagłówek sekcji stoi w rozmiarze nagłówka sekcji, 18 px, w `text-strong`,
  z belką w `accent` po lewej o szerokości 4 px (D-499). Nagłówkami sekcji są
  nagłówki krain w zakładkach „Krainy” i „Postęp” ekranu Mapy (D-325),
  „Cel”, „Teren”, „Co tu jest” i „Odbiera” strony mapy, każdy w swojej karcie,
  i „Wyślij na wyprawę” karty tej strony (D-327, D-329),
  „Zrozumienie” i „Umiejętności” ekranu Wiedza, nazwy sekcji okna końca
  przejścia i „Plan wyprawy” (D-180). Wiersz sekcji „Plan wyprawy” ma na początku zwijak
  (D-500), a za nim belkę i nagłówek. Licznik obok nagłówka sekcji, jak
  „{n} poznanych rzeczy”, stoi w `text-secondary`. Sekcja, która stoi w zakładce
  — „Drużyna” i „Skrzynka” Siedziby, „Wyposażenie” i „Umiejętności” ekranu Postać
  — nagłówka sekcji nie ma: jej nagłówkiem jest nazwa zakładki (D-276, D-287).
- Nagłówek grupy wewnątrz sekcji stoi w `text-strong` w rozmiarze treści
  (`--font-size-body`), bez belki i bez karty, a jego licznik, jak „· 18”,
  w `text-secondary`. Nagłówkami grup są „Czynności · {n}”, „Przedmioty · {n}”,
  „Stworzenia · {n}” i „od poziomu {n}” ekranu Wiedza, grupy zasobów w „Co daje”
  na ekranie Mapy (D-325), „od poziomu {n}” nad
  rzędem gałęzi na ekranie Postać, „Zabierz” i „Wynieś” planu wyprawy
  i nagłówki sekcji wyboru w oknie reguły i oknie grupy; tak samo wygląda napis
  „Koniec przejścia” nad tytułem okna końca przejścia. „sprawdzane od góry” nad
  listą reguł jest dopiskiem, nie nagłówkiem.
- Tytuł ekranu („Siedziba”, „Wiedza”, „Mapy”, „Panel właściciela”, imię na ekranie
  Postać), nazwa mapy na górze strony mapy, nazwa programu w edytorze, nagłówek
  formularza karty logowania i tytuł okna końca przejścia to tytuły, nie
  nagłówki sekcji: stoją w rozmiarze tytułu ekranu, 24 px, bez belki.
- „Autorzy grafiki” na karcie logowania to nie nagłówek, tylko podpis wiersza
  zwijaka w `text-secondary`, 13 px, bez belki i bez karty, a na Siedzibie
  odnośnik pod zakładkami, nie nagłówek sekcji (reguła States of shared controls,
  zwijak).

Każda sekcja stoi jako karta: blok na tle `panel` z cienką ramką w `divider`
i rogiem zaokrąglonym o promieniu 4 px, z nagłówkiem sekcji u góry. Odstęp
w karcie i odstęp między kartami zależą od miejsca i stoją w pliku tokenów.
Kartami są też sekcje ekranów, których makiety nie rysują: karty logowania,
listy kont i Programów. Części strony mapy — „Cel”, „Teren”, „Co tu jest”
i „Odbiera” — i karta „Wyślij na wyprawę” są kartami, każda sama, żadna w drugiej;
karta „Wyślij na wyprawę” ma ramkę w `accent` zamiast `divider` (D-499). Region w zakładce „Krainy” ma
nagłówek, licznik i pasek nad pasem, który ma własną cienką ramkę w `divider`,
więc nie dostaje karty (reguła The screen Mapy). Sekcja, która leży już w bloku na `panel` —
sekcje okna końca przejścia — dostaje tylko nagłówek, bez karty w karcie. Na Siedzibie kartą jest
treść wybranej zakładki; na ekranie Postać kartą jest tylko karta nagłówka
postaci, a treść wybranej zakładki stoi wprost pod paskiem zakładek, na tle
strony, bez karty; żaden blok nie obejmuje jej razem z paskiem zakładek. Karty obramowują części ekranu i ich nie przestawiają. Przegląd zmiany
ekranu czyta jego nagłówki i bloki wobec tej reguły.

### The screen Mapy

- **Decision:** D-325 · D-326 · D-327 · D-328 · D-329 · D-331 · D-332 · D-333 · D-439 · D-440 · D-441 · D-466 · D-243 · D-133 · D-134 · D-149 · D-188 · D-217 · D-244 · D-274 · D-279 · D-287 · D-281 · D-27 · D-39 · D-40 · D-42 · D-43 · D-44 · D-54 · D-55 · D-170 · D-180 · D-272 · D-276 · D-282 · D-389 · D-396 · D-447 · D-482 · D-489 · D-490 · D-499 · D-504 · D-505 · D-506
- **Invariant:** none
- **Good:** Na pasie Lasu kółko rozwiązanej mapy z „✓” i ramką w `positive`, a kółko Lasu — głębiej, które czeka, z ramką i głową wilka w `accent`, każde z nazwą mapy pod sobą jasnym tekstem z ciemnym cieniem na przyciemnionym obrazie; kłódka z ramką w `divider`, ikoną i podpisem „? · po: Las — głębiej” w `text-label`, na pasie z ciemniejszą warstwą na samym obrazie i z kłódkami w pełnym kolorze; kółko, którego wyszukiwarka nie znajduje, z ramką i ikoną w swoim kolorze zmieszanym z `panel`; pod nazwą zakładki „Krainy” „2 czeka” w `accent`, a pod „Postęp” „2 z 22” w `text-label`; u góry strony mapy nazwa mapy w rozmiarze tytułu ekranu i „● czeka” w `accent` na obrazie krainy; karta „Wyślij na wyprawę” w ramce `accent`, kafelek wybranej postaci w ramce `selected` z kropką znaczka wyboru w `accent`, a kafelek postaci w pętli z napisami i ramką w `text-disabled`, z przyciemnionym obrazem i linią „Pętla: Skraj lasu · wskrzeszenia 3 z 3”; „Wejdź jako Ala →” wypełnione `accent`, a „Puść w pętlę” i „Oceń na 12 ziarnach” z tekstem i ramką w `accent`; na telefonie pasek u dołu strony na `panel` z linią w `accent` u góry i „Wejdź →” w głównym wyglądzie; wiersz mapy w „Co daje” z linią faktów i pod nią liczbami zasobu, a w „Postęp” puste miejsce jako przerywana kreska w `text-disabled`; przy Mateczniku po pierwszej ocenie na końcu wiersza „niedźwiedź: 24 z 70” w `text`; w „Cel” strony Zbocza pod paskami wiersz „10 × kamień w plecaku” w `text` z ikoną kamienia maską w tym samym kolorze, a pod nim zdanie o tej samej minucie w `text-secondary` w rozmiarze szczegółu; pod postacią wynik oceny z nagłówkiem w `text-strong`, wierszem śmierci w `danger` i wierszem bez rozstrzygnięcia w `warning`, a przy liście „Program” „szczelny: 12 z 12” w `positive`.
- **Bad:** Pas, którego obraz rozciągnięto na szerokość pasa albo przeskalowano ułamkiem; kółko rozwiązanej mapy w `accent`, a mapy, która czeka, w `positive`; kłódka z nazwą mapy albo z warunkiem w `accent`; pas samych kłódek przygaszony przezroczystością całego pasa, przy której kłódka schodzi na swoim kółku poniżej progu D-42, a jej warunek traci pełny kolor; kółko, którego wyszukiwarka nie znajduje, przygaszone przezroczystością albo wyłączone, albo z kolorem schodzącym poniżej 4,5:1 na tle kółka; „jeszcze {n} →”, które nie liczy kłódek, albo stoi przy zerze; strona mapy otwarta w środku okna, z obrazem krainy nad oknem; „Krainy” otwierające się od góry po każdym „← Mapy”; kafelek postaci, której nie da się wybrać, przygaszony przezroczystością, z linią w `text-secondary` albo z „wskrzeszenia 0 z {c}” w `danger`; kropka „●” przed linią kafelka; „Na wyprawie: {mapa}” na kafelku; „Wejdź” przy każdej postaci karty; kafelek wybranej postaci w ramce `accent`; „Wejdź jako {imię} →” z imieniem postaci, która nie jest wybrana, albo bez zdania D-287 pod nieaktywnym „Wejdź →”; „Wejdź →” w pasku telefonu w zwykłym wyglądzie albo większe niż zwykły przycisk; karta „Wyślij na wyprawę” przytrzymana tylko w obrębie lewej kolumny strony, wyższa od okna albo z wynikiem oceny wychodzącym poza dolną krawędź okna; „Oceń na 12 ziarnach” albo „Puść w pętlę” w głównym wyglądzie; wiersz śmierci z oceny w `warning` albo wiersz bez rozstrzygnięcia w `danger`; „szczelny: 12 z 12” w `text`; zdanie „Na {k} z 12 ziaren program mapy nie rozwiązuje.” w `text-secondary`; wiersz „10 × kamień w plecaku” samą liczbą, bez ikony albo bez zdania o tej samej minucie; „Odbiera” puste na mapie bez pułapu i bez wygaszonej umiejętności; „Teren” i „Co tu jest” obok siebie w układzie telefonu; liczba niedźwiedzia przy Mateczniku przed pierwszą oceną albo jako „0”.

Ekran Mapy ma dwa adresy (D-325, D-332): pod `#/mapy` stoi katalog map, a pod `#/mapy/{map}` strona tej mapy w miejscu katalogu, z odnośnikiem „← Mapy” nad nią, który prowadzi do `#/mapy`. Katalog i strona nigdy nie stoją obok siebie, więc inną mapę wybiera się przez „← Mapy”. Strona mapy ma w układzie komputera dwie kolumny, a w układzie telefonu jedną, jeden obszar pod drugim (D-327, D-282, D-396). Zakładka, wpisany tekst, wybrana postać i miejsce, w którym gracz zostawił pasy i listy, żyją, dopóki ekran Mapy stoi, pod obu jego adresami; po wyjściu z ekranu otwiera się on na „Krainy”, z pustym polem szukania, od góry, z pasami otwartymi tak, jak mówi akapit o przewijaniu pasa w bok, i z kartą wybierającą pierwszą postać, którą da się wybrać (D-325, D-331, D-329).

Góra katalogu (D-325, D-276). Od góry stoi tytuł „Mapy” w rozmiarze tytułu ekranu, 24 px w obu układach, w `text-strong` i bez belki (reguła Section headings, group headings and cards), a obok niego w tym samym wierszu pole szukania; wąski wiersz łamie się tak, że pole stoi pod tytułem. Pod nimi stoją zakładki „Krainy”, „Co daje” i „Postęp” — wygląd zakładki i jej stany podają reguły Main button, secondary action and tab i States of shared controls — a ich pasek zostaje u góry okna, gdy treść się przewija (D-276). Na starcie wybrana jest „Krainy”. Pod nazwą zakładki stoi licznik, jak rysuje go makieta: „{n} czeka” w `accent` pod „Krainy”, dopóki jakaś mapa czeka, a gdy żadna nie czeka — nic; „lista po zasobach” w `text-label` pod „Co daje”; „{m} z {n}” w `text-label` pod „Postęp”, czyli rozwiązane mapy na wszystkie mapy z danych gry (D-276, D-499).

Pole szukania (D-325) ma napis „Szukaj mapy albo zasobu” i podpowiedź „szukaj mapy albo zasobu”; w jego ramce, po lewej, stoi lupa — ikona z game-icons.net (D-27) rysowana maską w `text-label`, roli podpowiedzi obok niej — a tekst pola zaczyna się za nią. Szuka otwartych map po fragmencie nazwy mapy albo nazwy zasobu, bez względu na wielkość liter, po obcięciu spacji na brzegach; polskich liter nie zrównuje, więc „ł” nie znajduje „l”. Mapa, której gracz jeszcze nie otworzył, nie ma nazwy, więc szukanie jej nie dotyczy. W „Krainy” szukanie przygasza kółko każdej otwartej mapy, której nie znajduje (niżej), a w „Co daje” i „Postęp” zostawia tylko znalezione wiersze; gdy nic nie pasuje, w miejscu list stoi „Nic nie pasuje do „{zapytanie}”.” w `text-secondary`. Wpisany tekst i wybrana zakładka żyją, dopóki ekran Mapy stoi, pod oboma adresami.

Zakładka „Krainy” (D-325, D-331, D-149). Każda kraina z danych gry stoi w kolejności danych, także kraina bez otwartej mapy, i ma od góry:

- nagłówek sekcji z nazwą krainy (reguła Section headings, group headings and cards), a obok niego licznik „{m} z {n} rozwiązanych” w układzie komputera, w rozmiarze treści, i „{m} z {n}” w układzie telefonu, w rozmiarze podpisu, w `text-secondary`, jak rysuje go makieta: m to rozwiązane mapy krainy, n wszystkie jej mapy w danych gry, także jeszcze nieotwarte;
- pasek tego udziału: wypełnienie w `positive` na torze w `highlight`, w obu układach, także w układzie telefonu (D-39); przy nagłówku, w układzie komputera, po prawej, stoją dwie strzałki (niżej);
- pas krainy z jej obrazem, ścieżką i kółkami map, w cienkiej ramce w `divider`, bez własnej karty.

Obraz krainy (D-272, D-271, D-389). Pas ma 200 px wysokości w układzie komputera i 180 px w układzie telefonu, a góra strony mapy 180 px i 120 px; obraz krainy stoi w dwukrotnym powiększeniu swoich pikseli w obu układach, 1344 × 200 px, wyśrodkowany w pionie, a część poza obszarem jest ucięta. Obraz nie jest nigdy przeskalowany ułamkowo ani rozciągnięty na szerokość pasa (D-389); pas dłuższy od obrazu powtarza obraz w bok, a obraz przewija się razem z pasem. Obraz leży pod ciemną warstwą (D-272). Każda kraina ma własny obraz złożony z obrazów paczki Pixel Crawler, a nazwę jego pliku bierze widok z danych krain, nie z nazwy krainy (D-271). Obraz na górze strony mapy ma ten sam rozmiar pikseli, a jego wysokość tnie obszar.

Ścieżka i kółka (D-331, D-466). Mapy krainy stoją jako kółka na przerywanej ścieżce, w kolejności danych map, ustawione przez grę zygzakiem — jedno wyżej, następne niżej — bez rozgałęzień: ścieżka łączy środki kolejnych kółek. Kółka stoją co 140 px w układzie komputera i co 96 px w układzie telefonu, pierwsze i ostatnie 80 px i 56 px od końców ścieżki, a środek każdego na 36 % wysokości pasa i następnego na 62 %, na przemian; te położenia są geometrią rysunku, liczoną w TypeScripcie w widoku (D-43). Kolor i grubość ścieżki to wartości wyglądu z pliku tokenów, nazwane po tym, do czego służą, nie rola z tabeli Roles (reguła No value in place of a design token). Kółko stoi na `panel`, a jego nazwa pod nim, na obrazie, jasnym tekstem z ciemnym cieniem, na części obrazu, którą ciemna warstwa przyciemnia; to krótki napis na obrazie, który ocenia się okiem (D-272, D-42). Kółko razem z nazwą jest jednym odnośnikiem do `#/mapy/{map}` (D-281, D-332), a w układzie telefonu trzyma cel dotyku `--touch-target-min` (D-396):

- rozwiązana mapa: „✓” i ramka w `positive` (D-331, D-134, D-39); nazwa mapy stoi pod kółkiem;
- mapa, która czeka, czyli otwarta i jeszcze nierozwiązana: ramka w `accent` i ikona pierwszego stworzenia, które na niej napada w kolejności danych mapy, albo „●” w `accent`, gdy żadne nie napada; ikona jest rysowana maską w tym samym kolorze (D-43, D-499); `accent` stoi tu jako ramka i jako ikona, nie jako tekst nazwy (D-499);
- czytnik ekranu czyta stan mapy, nie sam znak „✓” albo „●” (D-134);
- mapa, której mapa otwierająca nie jest rozwiązana, stoi jako kłódka bez nazwy: kółko na `panel` w ramce `divider`, w nim ikona `padlock` z game-icons.net rysowana maską w `text-label` (D-149, D-27); pod nią jej warunek otwarcia w `text-label`, z ciemnym cieniem na obrazie — „? · po: {mapa}”, który nazywa mapę otwierającą tam, gdzie ta jest otwarta, albo samo „?”, gdzie nie jest otwarta (D-149, D-272); nazwa mapy nieotwartej nie stoi nigdzie, kłódka także. Kłódka nie otwiera strony: nie jest odnośnikiem ani przyciskiem i nie wchodzi w kolejność klawiatury, a adres, który nazywa taką mapę, nie rysuje strony. Kłódki nie dotyczy szukanie: mapa bez nazwy nie ma czego znaleźć.

Kółko, którego wyszukiwarka nie znajduje (D-325, D-42). Kółko otwartej mapy, której szukanie nie znajduje, stoi przygaszone i dalej działa: kliknięcie albo dotknięcie otwiera stronę mapy. Rysuje swoją ramkę i swoją ikonę — także „✓” i „●” — w kolorze z D-331 zmieszanym z `panel` w udziale, który podaje plik tokenów, 80 %, a podpis pod nim w tym samym udziale. Kolor jest przyciemniony tylko tak daleko, że ramka i ikona trzymają co najmniej 4,5:1 na tle kółka; tę parę, `accent` i `positive` zmieszane z `panel`, trzyma niezmiennik `design-token-contrast` (reguła Contrast of every pair), więc przy zmianie palety udział liczy się od nowa. Przygaszenie nie bierze przezroczystości, która zepchnęłaby ramkę i ikonę poniżej progów D-42.

Przygaszenie przez role, nie przez przezroczystość (D-42, D-505, D-149). Na ekranie Mapy dwie rzeczy gasną inaczej niż kółko, którego szukanie nie znajduje, i żadna z nich nie bierze przezroczystości, która spycha tekst i ramki poniżej progów D-42:

- pas krainy, której każda mapa stoi jako kłódka, stoi przygaszony ciemniejszą warstwą na samym obrazie krainy; kółka kłódek i ich warunki stoją w pełnym kolorze, a sam pas nie dostaje przezroczystości (D-149);
- kafelek postaci, której nie da się wybrać: jego napisy i ramka stoją w `text-disabled`, a obraz postaci jest przyciemniony (D-505; niżej).

Ten akapit mówi tylko o tych dwóch rzeczach; kółko, którego szukanie nie znajduje, gaśnie tak, jak podaje poprzedni. Wartości przyciemnienia — ciemniejszej warstwy pasa kłódek i przyciemnienia obrazu na kafelku — ocenia się okiem, bo D-42 nie daje obrazowi progu.

Przewijanie pasa w bok (D-331, D-396). Pas dłuższy od swojego obszaru przewija się w bok we własnej ramce, a strona zachowuje szerokość okna (reguła Nothing scrolls to the side in the phone layout, and no text crosses its frame). W układzie komputera przewija go strzałki przy nagłówku krainy, a w układzie telefonu przeciągnięcie. Strzałki przy nagłówku krainy to zwykłe wspólne przyciski w wariancie `square` ze znakiem „‹” albo „›”, nazwane „W lewo” i „W prawo”, nieaktywne na tym końcu, na którym stoi ich pas; w układzie telefonu ich nie ma, bo pas przewija się przeciągnięciem. Przy krawędzi, za którą stoją kółka, pas ma zanik: lewy, gdy jest przewinięty od początku, prawy, gdy za jego prawą krawędzią coś jeszcze stoi. Licznik „jeszcze {n} →” stoi przy prawej krawędzi pasa, na jego obrazie, i liczy każde kółko pasa, kłódki też, którego środek stoi za prawą krawędzią pasa; przy zerze go nie ma (D-272). Pas otwiera się przewinięty do pierwszej mapy krainy, która czeka, tak że kółko tej mapy stoi w oknie pasa, z kółkami przed nim po lewej, o ile są. Tak otwiera się przy wejściu na ekran Mapy z innego ekranu; dopóki ekran Mapy stoi, pas stoi tam, gdzie gracz go zostawił, także po powrocie ze strony mapy przez „← Mapy”. Pas krainy, w której żadna mapa nie czeka, otwiera się przy ostatniej rozwiązanej mapie krainy, a gdy żadna nie jest rozwiązana, na początku.

Miejsce w pionie. Kliknięcie albo dotknięcie kółka otwiera stronę mapy od góry okna, z obrazem krainy i nazwą mapy w oknie, nie w jej środku. „← Mapy” wraca do „Krainy” przewiniętej w pionie tam, gdzie gracz ją zostawił, a wejście na ekran Mapy z innego ekranu otwiera go od góry (D-325). Katalog trzyma jedno miejsce w pionie, dopóki ekran Mapy stoi, bez względu na to, która zakładka stoi: „← Mapy” je przywraca, a wejście na ekran z innego ekranu otwiera katalog od góry.

„Co daje” i „Postęp” (D-325, D-134, D-466, D-149). Obie zakładki to listy, w których wiersz otwartej mapy jest odnośnikiem do `#/mapy/{map}`:

- „Co daje”: grupy po zasobie, zaczynając od tego, który daje najmniej otwartych map; nagłówek grupy to ikona zasobu, jego nazwa i z prawej liczba otwartych map, które go dają; w grupie najpierw rozwiązane. Wiersz mapy ma pod nazwą najpierw linię faktów mapy, z jej krótkim żądaniem, a pod nią liczby zasobu swojej grupy: „≈ {n} z {kafelki} · po {zapas}” i „+1 co {min} min”, albo „nie wraca” w `warning`. Szukanie szuka dalej po nazwie mapy albo zasobu: mapa znaleziona po nazwie zasobu stoi tylko w grupie tego zasobu, mapa znaleziona po własnej nazwie w każdej swojej grupie, a grupa bez wiersza nie stoi.
- „Postęp”: każda kraina z danych gry w kolejności danych, także kraina bez otwartej mapy, ma nagłówek — nazwę krainy i „{m} z {n}” w `text-secondary` — a pod nim wiersze wszystkich map, które gracz już otworzył, rozwiązanych i nierozwiązanych razem, w kolejności danych gry, bez osobnego miejsca dla rozwiązanych (D-466); za nimi stoi po jednym pustym miejscu na każdą mapę, której gracz jeszcze nie otworzył. Puste miejsce to przerywana kreska w `text-disabled`, bez nazwy, o trzech długościach po kolei; przy szukaniu go nie ma, a kraina, w której szukanie nic nie znalazło, nie stoi.
- Wiersz mapy w obu listach ma dwie linie. W pierwszej stoi kółko stanu po lewej, nazwa mapy w `text` i po prawej ikony stworzeń, które na mapie napadają, w `text-secondary`. Kółko to „●” w `positive` przy mapie rozwiązanej i „○” w `text-secondary` przy otwartej; czytnik ekranu czyta je jako „Rozwiązana” albo „Otwarta” (D-134). W drugiej linii, pod nazwą, stoją fakty mapy w `text-secondary`, w tej kolejności: czas passy („12 h”, a gdy nie jest pełną liczbą godzin, w minutach), „{n} do pokonania”, „{n} × {Przedmiot}”, gdy warunek mapy żąda sztuk przedmiotu w plecaku — „10 × Kamień”, z nazwą przedmiotu z jego wpisu w danych i wielką pierwszą literą — „⊘ wnosisz {n}” i „wynosisz {n}” w `warning`, „bez ognia {n} min” oraz „krok {n} min” tylko tam, gdzie krok odstaje od kroku większości map (D-333). Mapa, której warunek nie żąda sztuk, faktu „{n} × {Przedmiot}” nie ma. Każdy fakt jest osobnym elementem, który się nie łamie w środku; wąski wiersz łamie się między faktami.
- Rekord niedźwiedzia (D-440) stoi w wierszu mapy, której dane nazywają to stworzenie do rekordu (Las — matecznik), w obu listach: po pierwszej ocenie na tej mapie jest ostatnim faktem wiersza, „niedźwiedź: {n} z {zdrowie}”, w roli `text`, z „ze” zamiast „z” przed liczbą, której pierwsze wypowiedziane słowo zaczyna się od „sze” albo „st” albo jest zerem („ze 120”, „ze 16”, ale „z 24”, „z 7”, „z 70”). Przed pierwszą oceną nie stoi wcale. Zapamiętuje go przeglądarka (D-441).
- W układzie telefonu wiersz mapy ma co najmniej `--touch-target-min` wysokości i jest celem dotyku (D-396); wiersz pod kursorem ma tło `highlight`, a na urządzeniu bez kursora, które nie najeżdża, tła pod kursorem nie ma (reguła Two layouts and one threshold between them).

Strona mapy (D-327, D-328, D-333). Strona zaczyna się od obrazu krainy tej mapy na górze, z ciemną warstwą przy dolnym brzegu, na którym stoją krótkie napisy (D-272): nazwa mapy w rozmiarze tytułu ekranu, 24 px w obu układach, także w układzie telefonu, w jasnym tekście z ciemnym cieniem, obok niej znacznik stanu — „✓ rozwiązana” w `positive` (D-134), a przed rozwiązaniem „● czeka” w `accent` — a pod nimi nazwa krainy (D-499). Pod obrazem układ komputera ma lewą kolumnę z „Cel” u góry i parą „Teren” i „Co tu jest” obok siebie pod nim, a w prawej kolumnie kartę „Wyślij na wyprawę”; układ telefonu ma „Cel”, „Teren”, „Co tu jest” i „Odbiera” jedno pod drugim w tej kolejności, a kartę ostatnią (D-396). „Odbiera” stoi tylko na mapie z pułapem albo wygaszoną umiejętnością, w układzie komputera pod parą „Teren” i „Co tu jest”, na całą szerokość lewej kolumny. Każda część to karta z nagłówkiem sekcji (reguła Section headings, group headings and cards), a części, której mapa nie ma, nie rysuje się wcale. Strona pokazuje wszystko, co dane mapy trzymają, bez względu na to, co gracz odkrył (D-328); liczby bierze z funkcji symulacji, a widok je tylko wypisuje (D-333).

- „Cel” (D-327, D-133): krótkie zdanie, czego mapa żąda, pisane ręcznie w danych mapy, w `text`; pod nim pasek na każde wymaganie warunku rozwiązania, z torem w `highlight`, z nazwą i „0 / {wymagane}” w `text` obok, w kolejności i z nazwami paska w nagłówku ekranu przejścia (D-133), a passa w godzinach, albo w minutach, gdy nie jest pełną liczbą godzin; paski stoją na stronie puste, bo strona nie zna przejścia. Przy wymaganiu sztuk przedmiotu w plecaku stoi ikona przedmiotu z danych gry, rysowana maską w kolorze tekstu obok (D-43), i pod nim zdanie „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz” w `text-secondary` w rozmiarze szczegółu; dopiero pod paskami zdanie warunku rozwiązania z danych mapy w `text-secondary` w rozmiarze szczegółu (D-133). Słowa wymagania, nazwę i ikonę przedmiotu daje jego wpis w danych, a mapa, której warunek nie żąda sztuk, wiersza nie ma.
- „Teren”: tabela, podpis w `text-secondary` w jednej kolumnie i wartość w `text` w następnej — „siatka 4 × 4”, „wejście stałe”, „krok 5 min”, „bez ognia 83 min — otoczenie 25 °C”, gdzie dopisek po wartości, także „— drożej niż zwykle” albo „— taniej niż zwykle” przy kroku innym niż zwykły, stoi w `text-secondary` (D-333).
- „Co tu jest”: zasoby, a po nich stworzenia, które napadają na mapie. Wiersz zasobu i wiersz stworzenia mają ikonę w osobnej kolumnie, w pierwszej linii nazwę, a pod nią szczegół w `text-secondary` w rozmiarze szczegółu. Zasób ma nazwę w `text` i „≈ 16 z 16 kafelków · po 12 · +1 co 30 min”, albo „nie odnawia się” w `warning`. Stworzenie ma nazwę w `danger`, bo może kosztować postać (D-39), a pod nią jego zdrowie i cios, szansę napaści na minutę, spokój i średni odstęp — jedną łączną liczbę — pisane według D-333. W wierszu stworzenia, które dane mapy nazywają do rekordu, pod wierszem szansy stoi jego rekord „niedźwiedź: {n} z {zdrowie}”, pisany jak w wierszu listy („z 70”, „z 24”), w roli `text`, i dopiero po pierwszej ocenie na tej mapie (D-440).
- „Odbiera”: „wnosisz najwyżej {n}” i „wynosisz najwyżej {n}” w `warning`, a pod nimi, przy mapie, której dane wygaszają umiejętności, wiersz „gasi: {umiejętność}” na każdą z nich w kolejności danych mapy, też w `warning`; „Odbiera” stoi także na mapie bez pułapu, która coś wygasza.

Karta „Wyślij na wyprawę” (D-329, D-504). Karta stoi na `panel` w ramce w `accent` (D-499), a jej nagłówek „Wyślij na wyprawę” jest nagłówkiem sekcji. W układzie komputera stoi w prawej kolumnie strony, pod obrazem krainy (D-327): przy otwarciu strony stoi w jej przepływie, a od chwili, gdy strona przewinęła ją do górnej krawędzi okna, jest w oknie przytrzymana, bez względu na wysokość lewej kolumny, i nigdy nie jest wyższa od okna. Od tej chwili jej górna część — kafelki, „Program”, „Wejdzie: …”, „Wejdź jako {imię} →”, linia wprawy, „Oceń na 12 ziarnach” i „Puść w pętlę” — stoi w oknie w całości, a wynik oceny pod przyciskami dostaje resztę wysokości okna i przewija się we własnym obszarze, gdy jest dłuższy; gdy sama górna część nie mieści się w oknie, cała karta przewija się w sobie. Przy otwarciu strony górna część sięga poniżej dolnej krawędzi okna, gdy jest wyższa niż miejsce, które okno zostawia pod obrazem — przy większej drużynie w oknie 1280 × 720 px „Wejdź jako {imię} →” stoi wtedy pod dolną krawędzią, dopóki strona się nie przewinie — a na stronie, której przewijanie kończy się, zanim karta dojdzie do górnej krawędzi okna, karta nie jest przytrzymana, przesuwa się ze stroną i na końcu przewijania stoi w oknie w całości (D-504). W układzie telefonu karta stoi ostatnia na stronie, w jej przepływie. Od góry stoją w niej:

- kafelek każdej postaci w kolejności utworzenia (D-54). Kafelek to wspólna komórka wyboru w wyglądzie kafelka (D-44): obraz postaci, jej imię, pod nim jej linia i po prawej okrągły znaczek wyboru. Stoi stale na tle `highlight`, jaśniejszy od karty, z ramką w `control-border`, bo się go klika, a pod kursorem tło i ramka zostają (D-40). Obraz na kafelku to nieruchoma pierwsza klatka arkusza stania, w polu 40 px, arkusz rysowany w 240 × 60 px i przesunięty o −10 px i −20 px, jak rysuje go makieta (D-272). Imię stoi w `text-strong` i łamie się w swoim wierszu, bez ucinania (reguła A name typed by the player breaks in its row). Linia pod imieniem mówi, gdzie postać jest, i stoi w `text-secondary`: „W obozie · wskrzeszenia 3 z 3”, z „wskrzeszenia {u} z {c}” po stanie, a przy zerze użyć w `danger` (D-217); nie stoi przed nią kropka „●” (D-329, D-39), bo to nie jest linia tego, co postać robi (D-447), i nie stoi po niej „ⓘ”. Znaczek wyboru to pierścień w `control-border`, a w nim, przy postaci wybranej, kropka w `accent` (D-499);
- wybór: gracz wybiera jedną postać kliknięciem albo dotknięciem jej kafelka; wybrany kafelek stoi w ramce `selected` podwójnej grubości, z drugą linią w środku ramki, jak rysuje go makieta, więc treść kafelka się nie przesuwa (D-40, D-329). Karta otwiera się z pierwszą postacią w kolejności D-54, którą da się wybrać, a wybór żyje, dopóki ekran Mapy stoi, pod obu adresami. Gdy wybrana postać przestaje dawać się wybrać, jak po „Puść w pętlę”, wybór przechodzi na pierwszą postać w kolejności D-54, którą da się wybrać, jak przy otwarciu karty, a karta pokazuje jej program i jej linie;
- kafelek postaci, której nie da się wybrać — jest w pętli zarobkowej albo w ręcznym przejściu (D-55, D-244) — stoi przygaszony przez role, nie przez przezroczystość, na tym samym tle `highlight` co każdy kafelek: jego napisy i ramka stoją w `text-disabled`, a obraz postaci jest przyciemniony (D-505, D-42). Jego linia, cała, także „wskrzeszenia {u} z {c}” i także przy zerze użyć, stoi w `text-disabled`; `text-secondary` i `danger` z D-217 mówią o kafelku, który da się wybrać. Przed „ · wskrzeszenia {u} z {c}” stoją słowa stanu z D-447 i D-244, skrócone do mapy, bez minuty i liczb pętli: „Przejście: {mapa}”, dopóki ręczne przejście tej postaci trwa albo czeka w pauzie; „Przejście: {mapa} · postać zginęła” albo „Przejście: {mapa} · mapa rozwiązana”, gdy się skończyło i czeka na „Restart” albo „Zakończ”; „Pętla: {mapa}”, gdy postać jest w pętli zarobkowej; {mapa} to nazwa mapy z danych gry (D-505). Przed tą linią też nie stoi kropka „●” (D-329). Kafelka, którego nie da się wybrać, nie klika się, a karta nie ocenia programu dla jego postaci, bo ocenia tylko dla postaci wybranej (D-506);
- lista „Program” wybranej postaci (D-170) jako wspólna lista wyboru, z nazwą pola „Program” w `text-label`, a obok niej ocena zapamiętana (D-440): „szczelny: 12 z 12” w `positive` przy wyniku dwanaście z dwunastu, a przy niższym wyniku „{n} z 12” w `text`. Gdy skrzynka ma mniej przedmiotu, niż ocena wzięła, wynik zostaje bez odznaki — „12 z 12” stoi wtedy w `text`, bo odznaka gaśnie — a obok niego stoi dopisek „oceniono z zapasem, którego dziś nie ma w skrzynce” w `warning`, jak inne ostrzeżenia karty, które mówią, że coś nie zadziała tak, jak wynik obiecuje, na przykład „Pętla nic nie zarobi do skrzynki” (D-39, D-326). Przy liście stoi podpowiedź 1 samouczka, od otwarcia strony mapy z postacią do „Wejdź jako {imię} →” (D-482; reguła Hints of the tutorial);
- „Wejdzie: …” w `text-secondary`, zawsze, także „Wejdzie: nic” (D-180), i ostrzeżenie o przyciętym planie w `warning` (D-188);
- „Wejdź jako {imię} →”, główny przycisk wypełniony `accent`, z tekstem w `on-accent` (D-274), w jednym rozmiarze, który reguła Main button, secondary action and tab daje przyciskowi głównemu stojącemu samemu w karcie, która wysyła gracza dalej: 52 px wysokości i tekst 17 px, w obu układach. „{imię}” to imię postaci wybranej w karcie; imię łamie się w przycisku, bez ucinania. Kliknięcie otwiera ekran przejścia wybranej postaci;
- pod przyciskiem, w jednym wierszu, linia wprawy mapy w `text-secondary` w rozmiarze szczegółu, jak rysuje ją makieta — „Za pierwsze rozwiązanie tej mapy dostanie wprawę.” albo „Tę mapę już rozwiązała: przejście nie da jej wprawy.” (D-329, D-489) — obok „Oceń na 12 ziarnach” i, tylko przy postaci, która mapę sama rozwiązała, „Puść w pętlę” (D-490), obie jako akcje sekcji z tekstem i ramką w `accent`, bez wypełnienia (D-274, D-279); obok „Puść w pętlę” stoi „Pętla nic nie zarobi do skrzynki” w `warning`, gdy lista „Wynieś” jest pusta (D-326);
- wynik oceny pod przyciskami, dopóki stoi (D-329, D-439): nagłówek „Ocena na 12 ziarnach: {n} z 12 rozwiązanych” w `text-strong`, bo to wartość, na którą patrzy się najpierw (D-40); dwanaście wierszy „Ziarno {i}: …”, każdy w roli swojego wyniku — „rozwiązane” w `positive`; śmierć — „mag zamarzł w {m}. minucie”, „mag umarł z głodu w {m}. minucie” albo „mag zginął w walce w {m}. minucie” — w `danger`, bo w pętli taka śmierć grozi utratą postaci; „bez rozstrzygnięcia po {pułap} minutach” w `warning`, bo mapa nie zostanie rozwiązana (D-39), przy czym {pułap} to pułap minut z danych gry (D-439) — a pod wierszami zdanie „Ocena nic nie kosztuje: nie bierze ze skrzynki, nic nie płaci, a śmierć w niej nie zabiera wprawy ani wskrzeszenia.” w `text-secondary`, jako wyjaśnienie (D-40). Przycisk „Oceń na 12 ziarnach” na czas liczenia oceny jest wyłączony i czyta „Oceniam…” (reguła States of shared controls). Wynik stoi, dopóki gracz nie wybierze innego programu albo innej postaci, nie oceni ponownie albo nie opuści strony;
- drugie kliknięcie „Puść w pętlę” (D-243): po pierwszym kliknięciu, gdy któreś ziarno nie jest rozwiązane, nad przyciskiem stoi „Na {k} z 12 ziaren program mapy nie rozwiązuje.” w `warning` (mapa nie zostanie rozwiązana, D-39), a przycisk czyta „Puść mimo to” i zostaje akcją sekcji, jak „Puść w pętlę”. Gdy wszystkie dwanaście ziaren jest rozwiązane, „Puść w pętlę” rusza od razu i żadne takie zdanie nie stoi. Po „Puść w pętlę” albo „Puść mimo to”, gdy pętla rusza, fokus stoi na kafelku postaci, na którą przeszedł wybór, a gdy żadna postać nie da się wybrać, na nagłówku „Wyślij na wyprawę” karty, który bierze wtedy fokus, a poza tym nie stoi w kolejności klawiatury (reguła Focus does not fall to the page).

Ocena, jej odznaka, dopisek o zapasie i zdanie przed drugim kliknięciem nie wnoszą nowej roli, wartości tokenu ani znaczenia roli: każda część stoi w znaczeniu z tabeli Roles, a przyciski oceny i „Puść w pętlę” — także jako „Puść mimo to” — to akcje sekcji, jeden z rodzajów wspólnego przycisku (D-274, D-44).

Karta bez wyboru (D-329, D-287). Gdy żadnej postaci nie da się wybrać, bo każda jest w pętli zarobkowej albo w ręcznym przejściu, albo gdy drużyna jest pusta, karta stoi bez wyboru: kafelki stoją przygaszone, każdy z tym, gdzie jest postać, a lista „Program” i linie postaci — „Wejdzie: …”, linia wprawy, „Oceń na 12 ziarnach” i „Puść w pętlę” — nie stoją. Główny przycisk stoi na swoim miejscu, nieaktywny, jako „Wejdź →” bez imienia, i traci główny wygląd, jak każdy wyłączony przycisk główny. Pusta drużyna ma w karcie zdanie „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.” w `text-secondary`.

Ręczne przejście, które czeka albo się skończyło (D-287). „Wejdź jako {imię} →” i „Wejdź →” karty i „Wejdź →” paska telefonu stoją nieaktywne, a postać tego przejścia nie daje się wybrać w karcie. Pod nieaktywnym „Wejdź jako {imię} →” stoi „Przejście na mapie {mapa} jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.” w `text-secondary`; gdy w karcie nie ma wybranej postaci — bo postać tego przejścia jest jedyną postacią drużyny albo każda inna jest w pętli zarobkowej — to samo zdanie stoi pod nieaktywnym „Wejdź →” karty. Druga część zdania, „Wróć do niego i je zakończ, żeby wysłać postać.”, jest odnośnikiem do ekranu tego przejścia (D-281), `#/postac/{n}/przejscie` postaci tego przejścia, nie postaci wybranej, w tej samej roli `text-secondary`. Po „Zakończ” zdania i odnośnika nie ma.

Pasek telefonu (D-329, D-327, D-44, D-499). W układzie telefonu u dołu okna jest przypięty pasek, który stoi na stronie mapy zawsze: blok na tle `panel` z tekstem w `text` i cienką linią w `accent` u góry (D-499). Linia jest linią bloku, nie tekstu, i nie bierze koloru tekstu obok. Pasek leży nad ekranem i jego warstwami, ramkami podpowiedzi też. Po lewej stoją imię wybranej postaci w `text-strong` i pod nim nazwa jej programu w `text-secondary`, w rozmiarze szczegółu; po prawej „Wejdź →” w głównym wyglądzie, który robi to samo co „Wejdź jako {imię} →” karty — a wysokość ma zwykłego przycisku, bez większego rozmiaru karty (reguła Main button, secondary action and tab). Imię i nazwa programu łamią się w pasku w swoim wierszu, bez ucinania. Gdy w karcie nie ma wybranej postaci, pasek stoi dalej, z nieaktywnym „Wejdź →”, bez imienia i bez programu. Pasek stoi w układzie strony, za nią, i przykleja się do dołu okna (`position: sticky`), dopóki strona biegnie pod nim; na końcu strony spoczywa w swoim miejscu, o krok odstępu pod kartą, więc koniec strony da się przewinąć spod paska także wtedy, gdy długie imię zawija pasek i robi go wyższym. Pasek sięga krawędzi okna przez boczny odstęp strony i trzyma odstępy wewnętrzne makiety z pliku tokenów, a przycisk cel dotyku `--touch-target-min`, jak każdy przycisk; pasek nie wnosi nowej roli ani znaczenia roli.

Układ telefonu i komputera (D-396). W układzie telefonu cel dotyku `--touch-target-min` trzymają kółko z nazwą, zakładka, wiersz listy, kafelek postaci i „Wejdź →” paska. Przytrzymanie karty w oknie, zanik pasa, licznik „jeszcze {n} →” i pasek telefonu pokazuje przeglądarka, nie test układu: sprawdza je agent w przeglądarce, w oknie 1280 × 720 px i przy obszarze strony 360 px, przy karcie z kilkoma postaciami i rozwiniętym wynikiem oceny, także na mapie o krótkiej lewej kolumnie (reguła A change is checked in both layouts). Przegląd zmiany ekranu Mapy czyta użyte role wobec ich decyzji, każde przygaszenie wobec pytania, czy nie bierze przezroczystości, i każdy obraz wobec pytania, czy stoi w dwukrotnym powiększeniu pikseli.

### The screen Wiedza

- **Decision:** D-416 · D-487 · D-363 · D-280 · D-281 · D-282 · D-291 · D-199 · D-200 · D-44 · D-39 · D-40 · D-43 · D-396 · D-496 · D-499 · D-500
- **Invariant:** none
- **Good:** Nagłówek „Wiedza” w `text-strong` nad dwoma obszarami, każdym w karcie z nagłówkiem sekcji z belką w `accent`; „Czynności” w `text-strong` w rozmiarze treści i „· 18” w `text-secondary` nad rzeczami w dwóch kolumnach w układzie komputera i przy 360 px, a w sześciu w oknie układu telefonu szerokim na 1100 px, każda z ikoną w kolorze nazwy; wiersz drzewa na całą szerokość obszaru, pod cienką linią w `divider`, ze zwijakiem na początku, z szewronem w prawo, nazwą „Eksploracja” w `text-strong` i „4 gałęzie” w `text-secondary` przy prawym brzegu; po rozwinięciu gałąź „Długi krok · 2 stopnie · od poziomu 2” z „1 · 2 pkt” w kolumnie po prawej, pod nią „Krótsze przejście między polami” w `text-secondary`, a pod opisem linia stopni: „bez gałęzi” nad „5 min”, „I · 1 pkt” nad „3 min” i „II · 2 pkt” nad „1 min”; „Zwiad · 1 stopień · od poziomu 5” z samym opisem i „3 pkt”.
- **Bad:** Przy drzewie albo gałęzi poziom postaci, wprawa, punkty do wydania, kupiony stopień, „teraz → po kupnie” albo „Kup”; gałąź rzędu wyższego niż pierwszy bez „od poziomu {n}” albo z poziomem postaci w miejscu poziomu rzędu z danych; zdanie w obszarze, który nie ma jeszcze rzeczy; obszar „Umiejętności” przed pierwszym poznanym drzewem; nazwa rzeczy bez jej ikony; rzeczy Zrozumienia w jednej kolumnie; nagłówek obszaru w `text-label` bez belki albo nagłówek grupy z belką; wiersz drzewa jako przycisk z ramką szeroki na swój napis albo rozwijany tylko zwijakiem; zwijak jako osobna kontrolka zamiast wspólnego przycisku; linia stopni schowana w układzie telefonu albo stopień przecięty między dwie linie; linia stopni przy „Zwiad”, „Obchód”, „Czysty płomień” albo „Ucisk”.

Ekran Wiedza (`#/wiedza`, D-416, D-281) ma nagłówek „Wiedza” i pod nim dwa obszary, każdy
osobny (D-282): po lewej Zrozumienie, po prawej drzewa umiejętności. Nagłówek jest w
`text-strong`, jak „Siedziba” na swoim ekranie (D-40); w układzie komputera obszary stoją obok
siebie jak dwie kolumny strony mapy, a w układzie telefonu, w oknie węższym niż 1280 px, jeden pod
drugim, Zrozumienie nad drzewami umiejętności (D-396, reguła Two layouts and one threshold
between them).

- Obszar Zrozumienie jest kartą (reguła Section headings, group headings and cards): nagłówek
  sekcji „Zrozumienie” i obok niego licznik „{n} poznanych rzeczy” w `text-secondary`. Pod nimi
  grupy „Czynności · {n}”, „Przedmioty · {n}” i „Stworzenia · {n}” z nagłówkiem grupy, którego
  licznik stoi w `text-secondary`; w grupie każda rzecz to
  ikona z danych gry i nazwa w `text`, a ikona jest rysowana maską w kolorze nazwy obok niej,
  jak ikona czynności w edytorze programu (D-291, D-43). Grupa bez rzeczy nie stoi, a obszar bez
  żadnej rzeczy ma sam nagłówek i licznik, bez zdania.
- Pod nazwą każdej rzeczy stoi zawsze, bez klikania, jej opis z danych gry w `text-secondary`, jak
  opis gałęzi w prawym obszarze (D-416). Pod opisem przedmiotu i ogniska stoją linie wyliczone z
  danych gry, nie z tekstu opisu (D-487): najpierw po jednej na każdą drogę, którą rzecz się
  bierze — „Skąd: Zbierz z kafelków mapy” przy zasobie, „Skąd: Wytwórz (3 jagody)” przy przedmiocie
  z przepisem, ze sztukami przepisu zapisanymi jak cena czynności (D-363), „Skąd: łup po pokonanym
  ataku — wilk” przy łupie i „Skąd: Wytwórz — ognisko (6 patyków)” przy ognisku — z nazwami
  czynności, przedmiotów i stworzeń z danych także wtedy, gdy gracz ich jeszcze nie odkrył; potem
  jedna linia wartości bazowych, „Bazowo, bez wprawy i umiejętności: ” i części oddzielone „ · ”, na
  przykład „+25 % sytości · jedzenie 5 min”, liczby z przecinkiem dziesiętnym i rzeczownikami
  odmienionymi przez liczbę; liczba i jej jednostka albo rzeczownik stoją razem, złączone twardą
  spacją, jak stopień linii stopni jest jednym kawałkiem, więc wąska kolumna ich nie rozdziela.
  Ognisko ma wśród wartości bazowych także minuty swojego wytwarzania, jak przedmiot z przepisem.
  Linie pochodzenia i wartości stoją w `text-secondary` w rozmiarze szczegółu, jak szczegół wiersza
  „Co tu jest” na stronie mapy; przedmiot, którego dane nie trzymają
  żadnej liczby, linii wartości nie ma, a czynność i stworzenie mają sam opis. Każda linia łamie się
  między słowami w kolumnie swojej rzeczy i nie wychodzi poza nią.
- Rzeczy grupy stoją w kolumnach, w obu układach tyle, ile zmieści szerokość obszaru, i co
  najmniej dwie: najmniejsza szerokość kolumny to 12em, szerokość, w której ikona i nazwa
  „Wytwórz — ognisko” stoją w jednej linii, a gdzie pół obszaru bez odstępu między kolumnami jest
  węższe — to pół, więc najwęższy obszar też mieści dwie kolumny. Rzeczy idą wierszami, od lewej
  do prawej, więc najnowsza stoi na końcu, a dłuższa nazwa łamie się między słowami w swojej
  kolumnie i nie wychodzi poza nią. Szerokość kolumny to wymiar układu, którego D-43 nie liczy.
  Powód: lista ma rosnąć wszerz, nie w dół, bo projekt dokłada rzeczy do poznania, a wąskie okno
  komputera jest telefonem i dostaje tyle kolumn, ile zmieści (D-396).
- Obszar Umiejętności jest kartą: nagłówek sekcji „Umiejętności” i licznik „{n} drzew” w
  `text-secondary`. Obszaru nie ma, póki gracz nie zna żadnego drzewa. Każde wejście na ekran
  zaczyna ze zwiniętymi drzewami.
- Wiersz drzewa stoi na całą szerokość obszaru, oddzielony od sąsiednich cienką linią w `divider`,
  i nie ma poziomu, paska ani punktów; na początku zwijak
  (D-500), z nazwą drzewa jako nazwą dostępną, który mówi
  `aria-expanded` (D-44) — potem nazwa w `text-strong`, a przy prawym brzegu „{n} gałęzi”
  w `text-secondary`, w rozmiarze podpisu, jak liczniki obszarów. Kliknięcie w dowolne miejsce
  wiersza rozwija albo zwija drzewo, a klawiatura dochodzi do zwijaka, który robi to samo Enterem
  albo Spacją, jak każdy przycisk (D-416). Stany zwijaka podaje reguła States of shared controls:
  error, empty i loading go nie dotyczą, bo nie ma wpisu, listy i nie czeka na serwer. W układzie
  telefonu cel dotyku trzyma wiersz zwijaka (D-396), a wiersz rozwija się dotknięciem
  w dowolnym miejscu.
- Gałąź rozwiniętego drzewa stoi pod wierszem, wcięta: w pierwszej linii nazwa w `text-strong`
  i „· {n} stopni” w `text-label`, a przy gałęzi rzędu wyższego niż pierwszy dalej w tej samej
  linii „· od poziomu {n}” jak nagłówek grupy, w `text-strong` w rozmiarze treści (D-496), gdzie
  {n} to poziom rzędu z danych gry, nie poziom postaci; gałąź pierwszego rzędu tego dopisku nie ma. Ceny wszystkich stopni po kolei,
  „1 · 1 · 2 pkt”, stoją w `text` w osobnej kolumnie po prawej, jak w starym Loopie; pod nazwą
  opis w `text-secondary`.
- Gałąź, której dane dają liczbę, ma pod opisem linię stopni (D-416), w obu układach: najpierw
  „bez gałęzi” nad wartością bez żadnego stopnia, potem każdy stopień po kolei, jego numer
  rzymski i „· {cena} pkt” nad wartością, którą daje — numer i „bez gałęzi” w `text-label`, cena
  w `text-secondary`, oba w rozmiarze podpisu, a wartość w `text`. Stopień jest jednym kawałkiem,
  który się nie łamie w środku; linia łamie się między stopniami, gdy obszar jest za wąski, i stoi
  wtedy w kilku rzędach stopni. Gałąź, której dane liczby nie dają, ma sam opis i ceny, bez linii
  stopni.
- Ekran nie pokazuje poziomu postaci, wprawy, punktów do wydania, kupionych stopni ani „Kup” i
  niczego w grze nie zmienia (D-416); kupuje się na ekranie Postać (D-200). „od poziomu {n}” przy
  gałęzi to poziom rzędu z danych gry, a nie poziom postaci. Linia stopni bierze liczby
  z tych samych danych gry co podgląd „teraz → po kupnie” ekranu Postać, ale nie ma słów „teraz”,
  „po kupnie” ani strzałki, bo nie mówi o żadnej postaci.
- Ekran mieści się przy obszarze strony 360 px bez przewijania w bok i bez napisu poza ramką,
  a jego reguł układu telefonu nie sprawdza test, tylko agent w przeglądarce (reguła A change is
  checked in both layouts).
- Ekran nie wnosi nowej roli, wartości tokenu ani znaczenia roli.

### The screen Postać

- **Decision:** D-445 · D-446 · D-447 · D-454 · D-456 · D-461 · D-462 · D-467 · D-471 · D-474 · D-481 · D-58 · D-144 · D-199 · D-200 · D-492 · D-494 · D-496 · D-217 · D-218 · D-244 · D-245 · D-287 · D-280 · D-282 · D-276 · D-272 · D-288 · D-289 · D-291 · D-389 · D-39 · D-40 · D-43 · D-44 · D-396 · D-274 · D-499 · D-500
- **Invariant:** none
- **Good:** Pod „← Siedziba” w `text-secondary`, bez podkreślenia, karta nagłówka na całą szerokość treści: po lewej obrazek postaci w polu 96 px na `highlight` w ramce w `divider`, obok imię „Ala” jako tytuł ekranu w `text-strong`, pod nim „pokolenie 2 · ”, znaczek maga i „Mag żywiołów” w `text-secondary`, „ · ” i „● W obozie” w `text` z kropką w `text-secondary`, pod tym plakietka „♥ Wskrzeszenia 3 z 3 ⓘ”, a po prawej przycisk główny „Wybierz mapę →” wypełniony `accent`, 52 px wysoki z tekstem 17 px; pod kartą zakładki „Wyposażenie” z „3 z 9 miejsc” i „Umiejętności” z „3 pkt do wydania” w `accent`, bez nagłówka sekcji w zakładce i bez karty wokół jej treści; w „Wyposażeniu” po lewej ludzik dwa razy większy niż na pasie obozu pośrodku dziewięciu kwadratowych kafelków na `highlight` w ramce w `control-border` — po lewej „Głowa”, „Tułów” i „Nogi”, po prawej „Ręka główna”, „Druga ręka” i „Plecy”, pod nim trzy kieszenie — z samymi ikonami w `text-strong` i z bladymi nazwami miejsc w `text-label` na pustych, a obok, w drugiej kolumnie, zdanie „Kliknij miejsce, żeby coś założyć ze skrzynki albo zdjąć.” w `text-secondary`, pod nim wiersze zużycia z ikoną, nazwą miejsca w `text-secondary` i słowami w `text` — „Tłuk — 16/22 ciosów, 14 obrażeń”, „Tarcza ze skóry — 14/20 ciosów, zdejmuje 2 obrażenia”, „Czapka z włókna — 480/500 min, −9 % chłodu” i „Toporek — 24/30 użyć, 4 min szybciej” — oddzielone liniami w `divider`; po dotknięciu kafelka ręki jego ramka w `selected`, a pod wierszami „Ręka główna: Tłuk — 16/22 ciosów, 14 obrażeń” w `text-strong` w bloku na `highlight` bez ramki i komórki wyboru na `panel`: „4 × patyk” jako jedna komórka z liczbą sztuk, dwa tłuki ze skrzynki jako dwie komórki, każda z ikoną i swoimi liczbami, w kolejności, w jakiej przybyły do skrzynki, i „Zdejmij” bez ikony, a gdy skrzynka jest pełna, wyszarzone z powodem „skrzynka pełna” w `text-secondary`; przy postaci w pętli na górze zakładki „Postać jest w pętli. Zmiana działa od następnego przejścia.” w `text-secondary`; w „Umiejętnościach” wiersz drzewa w kolumnach ze zwijakiem na początku i „Eksploracja”, „poziom 4”, paskiem grubym na 6 px o torze w `text-disabled` i wypełnieniu w `text`, „100 / 200” i „3 pkt”, całym na `highlight` pod kursorem, a zaraz po nazwie „+1 pkt czeka w pętli” w `text`; pod rozwiniętym drzewem nagłówek grupy „od poziomu 4” w `text-strong` i pod nim obok siebie dwa kafelki w ramkach, każdy z „Kup” z tekstem i ramką w `accent`, a przy rzędzie, do którego postać nie doszła, nagłówek „od poziomu 6” w `text-secondary` i kafelek w przerywanej ramce z wyszarzoną nazwą, opisem do przeczytania i nieczynnymi „Kup” i „Cofnij”.
- **Bad:** Pasek wprawy w `positive` albo jego tor w `highlight`, którego na tle strony prawie nie widać, albo pasek cieńszy niż 6 px; „+1 pkt czeka w pętli” na zielono; „Wybierz mapę →” w ramce stanu, jako element `button` zamiast odnośnika, bez wyglądu przycisku głównego, w karcie nagłówka postaci w przejściu albo w pętli albo pod linią zatrzymanej pętli zamiast pod „W obozie”; w karcie nagłówka przycisk inny niż „Wybierz mapę →” i „Zatrzymaj”; linia tego, co postać robi, bez kropki „●” przed nią w karcie nagłówka; kropka obok samego imienia; obrazek postaci w karcie nagłówka ruchomy albo w innej części klatki niż na karcie w Siedzibie; nagłówek „Wyposażenie” albo „Umiejętności” wewnątrz zakładki, z belką, nad zdaniem o przejściu; karta wokół treści zakładki ekranu Postać; „Kup” wypełniony `accent` albo zwykłym przyciskiem; ludzik w wielkości ludzika z pasa obozu albo na kawałku polany albo z tekstem na nim; nazwa przedmiotu albo liczba napisana na kafelku z ikoną, także liczba ciosów broni na kafelku ręki głównej, minuty czapki na kafelku „Głowa” albo użycia toporka na kafelku kieszeni; kafelek miejsca bez własnego tła, który `highlight` bierze dopiero pod kursorem, albo zmieniający ramkę pod kursorem; wiersz zużycia ręki głównej bez wierszy noszonej odzieży i tarczy albo wiersze w innej kolejności niż „Ręka główna”, „Druga ręka”, „Głowa”, „Tułów”, „Nogi” i po nich kieszenie w ich kolejności; wiersze zużycia pod kafelkami w układzie komputera; kieszeń z toporkiem bez swojego wiersza; odzież, tarcza albo toporek ze słowami broni; liczba ciosów pokazana przy broni, której ręka główna nie trzyma, albo liczba ciosów wpisana w kodzie widoku zamiast czytana z danych; dwa tłuki ze skrzynki jako jedna komórka „2 × tłuk”, tak że gracz nie wybiera egzemplarza; komórki tłuków w kolejności ich obrażeń albo zużycia zamiast kolejności przybycia do skrzynki; tłuk w ręce głównej z ciosami i obrażeniami z danych rodzaju zamiast z egzemplarza; kafelek z ikoną, który czytnik ekranu czyta samą nazwą przedmiotu, bez miejsca; wybrany kafelek zaznaczony tłem `highlight` zamiast ramki w `selected`; blada nazwa miejsca w `text-disabled`, jakby miejsca nie dało się użyć; wiersz zużycia przy przedmiocie na kafelku „Plecy”; kafelek miejsca, do którego nic nie pasuje, ukryty do chwili, gdy gracz ma pasujący przedmiot; kafelek jako `<button>` ekranu z klasą własną albo kafelek niższy albo węższy niż `--touch-target-min` w układzie telefonu; „Zdejmij” z ikoną; wyszarzona komórka wyboru bez powodu; ekran w dwóch kolumnach obok siebie jako gałąź zakładek albo zakładka „Wyposażenie” w jednej kolumnie w układzie komputera albo w dwóch kolumnach w układzie telefonu; drzewa rozwinięte, kafelek wybrany i zakładka „Umiejętności” otwarta przy wejściu na ekran; zwijak drzewa jako osobna kontrolka zamiast wspólnego przycisku; „← Siedziba” jako przycisk albo w układzie telefonu niższe niż `--touch-target-min`; zdanie o tym, od kiedy kupiony stopień działa, przy postaci, której przejście nie dotyczy, albo „Kup” wyłączone przy przejściu, które czeka w pauzie; gałęzie drzewa jako jedna lista bez nagłówków rzędów albo jako rysowane drzewo z węzłami i liniami; „−” i „+” zamiast „Cofnij” i „Kup”; „Cofnij” tylko przy gałęzi z kupionym stopniem; rząd, do którego postać nie doszła, ukryty albo wyszarzony razem ze swoim nagłówkiem; w układzie telefonu wiersz drzewa z poziomem, liczbami wprawy albo paskiem obok nazwy.

Ekran Postać (`#/postac/{n}`, D-281) stoi od góry w jednej kolumnie na całą szerokość treści: „← Siedziba”, karta
nagłówka postaci, zakładki „Wyposażenie” i „Umiejętności” i treść wybranej zakładki, która stoi wprost pod paskiem
zakładek, na tle strony, bez karty wokół siebie, w odstępie, jaki dzieli karty (reguła Section headings, group
headings and cards; na Siedzibie treść zakładki stoi w karcie sekcji). Obszary jednej zakładki (D-282) stoją obok siebie w układzie
komputera, a w układzie telefonu jeden pod drugim (D-396). Wygląd ekranu stoi w
`src/browser/character-screen.css`.

- Na górze ekranu, nad kartą nagłówka, w obu układach, stoi „← Siedziba”, odnośnik do Siedziby (D-280, D-281),
  jak w starym Loopie. Jest odnośnikiem, nie przyciskiem, bo ma adres, i stoi sam jako kontrolka: tekst w
  `text-secondary`, bez podkreślenia, jak pozycja paska menu, która nie znaczy miejsca gracza (reguła Menu
  bar, the menu „Konto” and the list of programs), w wysokości 36 px w układzie komputera; pod kursorem tło
  `highlight`, a rola tekstu zostaje; fokus rysuje reguła Visible focus bez dodatku (D-47). W układzie
  telefonu trzyma cel dotyku `--touch-target-min`, 48 px, w bloku `@media (width < 1280px)` arkusza ekranu,
  z tekstem pośrodku wysokości celu, a na urządzeniu, które nie najeżdża, nie dostaje tła pod kursorem
  (reguły Everything is done by touch, and every control holds the touch target i Two layouts and one
  threshold between them). Pasek menu znaczy na tym ekranie Siedzibę, więc do Siedziby prowadzą dwie drogi,
  strzałka i pozycja paska (D-280).
- Karta nagłówka postaci (D-446, D-447) stoi pod „← Siedziba” na całą szerokość treści, na `panel`, jak karta
  sekcji, i nie ma nagłówka sekcji. Po lewej stoi obrazek postaci: ta sama część klatki arkusza stania co na
  karcie postaci w Siedzibie, w polu 96 × 96 px w skali 2,25, z promieniem 8 px, na tle `highlight` w ramce w
  `divider` (D-40); skala jest ułamkowa, jak na makiecie, bo obrazek się nie rusza i nie drga, i jest
  nieruchomy, bo ruchomy ludzik nie stoi w karcie nagłówka obok imienia (D-445, D-446). Obrazek jest ukryty
  przed czytnikiem ekranu, bo nazywa postać imię; to wspólna część z kartą postaci w Siedzibie,
  `src/browser/view/character-portrait.tsx` z `src/browser/character-portrait.css`. Obok stoi imię jako
  nagłówek ekranu, w rozmiarze tytułu ekranu, w `text-strong`, łamane w swoim wierszu (reguła A name typed by
  the player breaks in its row), a pod nim jedna linia: „pokolenie {n} · ” od drugiego pokolenia (D-218),
  ikona archetypu rysowana maską w kolorze nazwy archetypu (D-43), nazwa archetypu w `text-secondary`, „ · ”
  i linia tego, co postać robi, w `text` (D-447), z kropką „●” przed nią, jak na karcie w Siedzibie: w
  `positive`, dopóki postać jest na mapie, w pętli zarobkowej albo w przejściu ręcznym, a w obozie w
  `text-secondary` (D-39). Linia mówi „W obozie”, „Przejście: …” albo wiersz pętli (D-244); po zatrzymaniu
  pętli linia czyta „W obozie”, a linia zatrzymania „Pętla zatrzymana …” w `text-secondary` stoi zaraz pod nią
  (D-245). Pod linią, a po zatrzymaniu pętli pod linią zatrzymania, stoi plakietka wskrzeszeń, ta sama co na
  Siedzibie, ze znakiem „ⓘ” i objaśnieniem, jedna dla całej drużyny (D-217; reguła The section „Drużyna” of
  Siedziba, która podaje jej wygląd, objaśnienie i zamykanie); jej kod to
  `src/browser/view/resurrection-plaque.tsx`, wspólny z Siedzibą. Kliknięcie albo dotknięcie poza
  objaśnieniem, w obu układach, zamyka je i działa tam, gdzie trafiło.
- Po prawej stronie karty stoi przycisk postaci. Przy postaci w obozie, także po zatrzymaniu pętli, jest nim
  przycisk główny „Wybierz mapę →” do `#/mapy` (D-447, D-280, D-274): odnośnik, nie przycisk, bo ma adres, ale
  w wyglądzie przycisku głównego, 52 px wysoki z tekstem 17 px w obu układach (reguła Main button, secondary
  action and tab), wypełniony `accent`, tekst w `on-accent`, bez podkreślenia; pod kursorem i wciśnięty
  wygląda jak przycisk główny, bez tła `highlight`; fokus rysuje reguła Visible focus bez dodatku (D-47). W
  pętli zarobkowej stoi w jego miejscu „Zatrzymaj” (D-244, D-44), w przejściu ręcznym nie stoi żaden przycisk, bo z
  tych stanów postaci nie da się wysłać, a innego przycisku karta nie ma (D-447). W układzie telefonu
  przycisk — „Wybierz mapę →” albo „Zatrzymaj” — stoi pod faktami na całą szerokość karty, a jego wysokość
  mieści cel dotyku `--touch-target-min`. Po „Zatrzymaj” w karcie nagłówka fokus stoi na „Wybierz mapę →”,
  które staje w jego miejscu.
- Pod kartą stoją zakładki „Wyposażenie” z licznikiem „{n} z {m} miejsc”, {n} to miejsca wyposażenia, które
  coś trzymają, a {m} wszystkie (D-461), i — od pierwszego poznanego drzewa — „Umiejętności” z licznikiem
  „{k} pkt do wydania” w `accent`, dopóki są punkty do wydania, a poza tym z liczbą poznanych drzew odmienioną
  przez liczbę — „1 drzewo”, „4 drzewa”, „5 drzew” — w `text-label` (D-446, D-199, D-276). Zakładki stoją
  w obu układach, jedna sekcja naraz; ich wygląd podaje reguła Main button, secondary action and tab. Każde
  wejście na ekran otwiera „Wyposażenie”, a drzewa stoją zwinięte. Wejściem jest zmiana adresu na ekran
  postaci, także z `#/postac/1` na `#/postac/2`, bo ekran buduje się od nowa dla każdej postaci; przejście
  między zakładkami ekranu wejściem nie jest, więc otwarty wybór miejsca i rozwinięte drzewa trwają przy nim.
  W zakładce nie stoi nagłówek sekcji „Wyposażenie” ani „Umiejętności”: nagłówkiem sekcji, która stoi w
  zakładce, jest nazwa zakładki, więc zdanie D-287 stoi na górze zakładki, tuż pod jej nazwą (D-287).
- Zakładka „Wyposażenie” (D-445, D-461, D-467, D-287, D-462). Na jej górze, nad obiema kolumnami, stoi w
  `text-secondary`, jako wyjaśnienie (D-40), jedno z dwóch zdań, gdy zachodzi jego przypadek:
  - przy postaci w pętli zarobkowej „Postać jest w pętli. Zmiana działa od następnego przejścia.”; kafelki
    pokazują wtedy wyposażenie ustawione na jej następne przejście, a ekran nie dokłada drugiego rzędu z tym,
    co postać trzyma w trwającym przejściu (D-462);
  - przy postaci, której przejście ręczne stoi w grze niezakończone — idzie, czeka w pauzie albo skończyło
    się i czeka na „Restart” albo „Zakończ” — „Przejście na mapie {mapa} jest niezakończone. Wyposażenie
    zmienisz po jego zakończeniu.” (D-287); kafelki tej postaci są wtedy wyłączone, a kafelki innych postaci
    zostają do wyboru.

  W układzie komputera zakładka ma dwie kolumny: ludzik z kafelkami miejsc w kolumnie szerokiej na 360 px i
  obok niej, 32 px dalej, reszta. W układzie telefonu jest jedna kolumna, z odstępem 8 px między częściami:
  ludzik z kafelkami stoi pierwszy, a pod nim to, co stoi w drugiej kolumnie.
- Ludzik postaci (D-445) stoi w zakładce pośrodku kafelków miejsc: ten sam obrazek i w tym samym takcie
  klatek co ta postać na pasie obozu Siedziby, ale dwa razy większy, nieruchomy pod ustawieniem
  ograniczenia ruchu, bez polany, wprost na płaskim tle zakładki (D-272). Makieta rysuje go w
  trzykrotności, a od niej odchodzi się tu, bo D-445 mówi „dwa razy większy”, a D-389 rysuje pas w
  dwukrotności pikseli obrazka. Stoi tak samo, cokolwiek postać robi. Jest obrazkiem: bez tekstu na nim i
  nad nim, bez reakcji na kliknięcie i klawiaturę, ukryty przed czytnikami ekranu, jak pas obozu (D-389).
  Postać stoi więc na ekranie dwa razy: jako nieruchomy obrazek w karcie nagłówka i jako ruchomy ludzik
  pośrodku kafelków.
- Kafelki miejsc (D-461, D-454, D-456) stoją w siatce trzech kolumn — 64 px, reszta, 64 px — i czterech
  rzędów po 64 px, z odstępem 8 px, najwyżej 340 px szerokiej i wyśrodkowanej; to wymiar układu, którego D-43
  nie liczy. Po lewej stronie ludzika stoją „Głowa”, „Tułów” i „Nogi”, po prawej „Ręka główna”, „Druga ręka” i
  „Plecy”, ludzik pośrodku przez trzy rzędy, a w czwartym rzędzie trzy kieszenie. Stoi każde miejsce, także to,
  do którego nic z danych gry jeszcze nie pasuje: jest wtedy puste (D-454). Kafelek miejsca ma 64 × 64 px,
  stoi stale na tle `highlight` w ramce w `control-border` i pod kursorem tła ani ramki nie zmienia (D-40).
  - Kafelek miejsca, które coś trzyma, pokazuje samą ikonę przedmiotu z danych gry, 34 × 34 px, tę samą co
    przy rzeczy w obszarze Zrozumienie ekranu Wiedza, rysowaną maską w `text-strong`, bo obok niej nie
    ma tekstu (D-43, jak ikona nad głową maga); nazwy przedmiotu ani liczby na nim nie ma, a czytnik
    ekranu czyta miejsce i przedmiot razem, „{miejsce}: {rzecz}” („Kieszeń 1: opatrunek”), tak jak
    brzmi nagłówek wyboru, z kieszeniami po numerach, więc trzy opatrunki w trzech kieszeniach nie
    brzmią jednakowo; dla broni w ręce głównej i dla egzemplarza w innym miejscu {rzecz} to słowa z
    wierszy zużycia: „Ręka główna: Tłuk — 16/22 ciosów, 14 obrażeń” dla egzemplarza broni, „Ręka
    główna: Patyk — 8/8 ciosów” dla broni liczonej w sztukach, „Głowa: Czapka z włókna — 480/500
    min, −9 % chłodu” dla odzieży, „Druga ręka: Tarcza ze skóry — 14/20 ciosów, zdejmuje 2
    obrażenia” dla tarczy i „Kieszeń 1: Toporek — 24/30 użyć, 4 min szybciej” dla toporka (D-461,
    D-467).
  - Kafelek miejsca, które nic nie trzyma, pokazuje bladą nazwę miejsca w `text-label` w rozmiarze 12 px,
    którego skala tekstu nie ma: bladość daje rola, nie przezroczystość ani nowy kolor. Nie jest w
    `text-disabled`, bo `text-disabled` mówi, że tego nie da się teraz użyć, a puste miejsce da się wybrać.
  - Kafelek wybrany ma ramkę w `selected`, jak wybrana komórka wyboru (D-40), i `aria-pressed`;
    jego treść zostaje w swojej roli, więc wybrane puste miejsce dalej ma bladą nazwę. Wybrany jest
    najwyżej jeden z dziewięciu. Kafelek wyłączony, przy niezakończonym przejściu ręcznym, ma treść
    w `text-disabled`.
- W drugiej kolumnie, od góry (D-461, D-467): zdanie „Kliknij miejsce, żeby coś założyć ze skrzynki albo zdjąć.”
  w `text-secondary`; pod nim zużycie broni, odzieży, tarczy i narzędzia (D-467, D-471, D-481): po jednym
  wierszu dla ręki głównej, gdy trzyma broń, i dla każdego innego miejsca, które trzyma egzemplarz, w
  kolejności „Ręka główna”, „Druga ręka”, „Głowa”, „Tułów”, „Nogi”, a po nich kieszenie w ich kolejności.
  „Plecy” wiersza nie ma nigdy: przedmiot na nich jest liczony w sztukach i się nie zużywa. Każdy wiersz ma
  ikonę przedmiotu 18 × 18 px, nazwę miejsca w `text-secondary` w rozmiarze drobnym w kolumnie szerokiej na
  co najmniej 88 px i słowa przedmiotu w `text`, bo to wartości do przeczytania, nie wyjaśnienia; wiersze
  oddziela linia w `divider` z odstępem 5 px nad i pod, a słowa każdego łamią się między słowami, gdy
  obszar jest wąski. W układzie komputera wiersze stoją obok kafelków, w układzie telefonu pod nimi (D-467).
  Słowa wiersza idą za rodzajem:
  - broń liczona w sztukach, patyk: „{Przedmiot} — {n}/{limit} ciosów”, „Patyk — 8/8 ciosów”:
    {limit} to ciosy broni z danych, a {n} to {limit} bez ciosów, które postać straciła tym rodzajem
    broni (`wearWords`); rangi „Mocne wiązanie” niczego do tego nie dokładają;
  - egzemplarz broni: „{Przedmiot} — {n}/{limit} ciosów, {d} obrażeń”, „Tłuk — 16/22 ciosów, 14
    obrażeń”: {limit} to ciosy tego egzemplarza, a {d} to jego obrażenia;
  - egzemplarz odzieży: „{Przedmiot} — {n}/{limit} min, −{p} % chłodu”, „Czapka z włókna —
    480/500 min, −9 % chłodu”: {limit} to minuty noszenia tego egzemplarza, a {p} to jego izolacja,
    procent chłodu, który odejmuje (D-58);
  - egzemplarz tarczy: „{Przedmiot} — {n}/{limit} ciosów, zdejmuje {r} obrażeń”, „Tarcza ze skóry
    — 14/20 ciosów, zdejmuje 2 obrażenia”: {limit} to ciosy tego egzemplarza, a {r} to obrażenia,
    które zdejmuje z ciosu stworzenia (D-144);
  - egzemplarz narzędzia: „{Przedmiot} — {n}/{limit} użyć, {m} min szybciej”, „Toporek — 24/30
    użyć, 4 min szybciej”: {limit} to użycia tego egzemplarza, a {m} to minuty, o które skraca;
    słowa nie nazywają czynności, którą skraca (D-467).

  W słowach egzemplarza {n} to {limit} bez jego zużycia, {d} i {r} stoją jedną liczbą, z
  rzeczownikiem odmienionym przez tę liczbę, a „użyć” po kresce i „min” stoją tak samo przy każdej
  liczbie (`pieceWords`). Egzemplarz niesie swoje liczby od wytworzenia albo zdobycia, więc rangi
  kupione przez postać niczego do nich nie dokładają. Liczby podaje symulacja; kod widoku żadnej z
  nich nie wpisuje (`wearWords` i `pieceWords` w `src/browser/view/gear-lines.ts`, te same słowa co
  wiersz wyposażenia ekranu przejścia, który przy narzędziu pomija minuty skrócenia, i kafle skrzynki w
  Siedzibie). Miejsce, które nic nie trzyma, wiersza nie ma; nie ma go też ręka z
  rzeczą, która nie jest bronią, choćby inna broń leżała w plecaku, ani kieszeń z rzeczą liczoną w
  sztukach, ani „Plecy” z taką rzeczą. Wiersz mówi o tym, co pokazuje kafelek miejsca, także przy postaci w pętli i przy postaci z przejściem ręcznym, i czyta
  liczby, które gra trzyma przy postaci poza przejściem, a dla egzemplarza liczby egzemplarza, który
  miejsce trzyma. Te liczby stoją tylko tu, w nagłówku wyboru miejsca, w nazwie jego kafelka dla
  czytnika ekranu i w komórkach wyboru, a w Siedzibie w nazwie i w szczegółach kafla egzemplarza w
  skrzynce, nigdy na kafelku miejsca ani na kaflu przedmiotu. Zużycie noszonej odzieży i tarczy gracz
  widzi tylko na ekranie Postać: wiersz wyposażenia ekranu przejścia wymienia rękę i kieszenie (reguła The
  body row of a map run). Wiersze nie wnoszą nowej roli.
- Wybór pod wierszami (D-461): dotknięcie kafelka wybiera go i otwiera wybór pod wierszami zużycia, w drugiej
  kolumnie, a w układzie telefonu pod kafelkami; dotknięcie innego kafelka przenosi wybór na niego, a drugie
  dotknięcie wybranego go zamyka; wybór przedmiotu albo „Zdejmij” też zamyka wybór. Każde wejście na ekran
  zaczyna bez wybranego kafelka, jak drzewa zaczynają zwinięte. Wybór stoi w bloku z promieniem 6 px i
  odstępem 12 px, na tle `highlight`, bez ramki (D-40).
  - Nad komórkami stoi nagłówek „{miejsce}: {rzecz}”, a przy pustym miejscu „{miejsce}: nic”,
    z kieszeniami po numerach — „Kieszeń 1: opatrunek”, „Kieszeń 2: nic” — w `text-strong`, bo to
    nazwa, na którą patrzy się najpierw (D-40); przy broni w ręce głównej i przy egzemplarzu w innym
    miejscu {rzecz} to słowa z wierszy zużycia, „Ręka główna: Tłuk — 16/22 ciosów, 14 obrażeń”,
    „Tułów: Kaftan z włókna — 610/610 min, −17 % chłodu” (D-461, D-467). Nad wyborem zajętego
    miejsca stoją więc liczby egzemplarza, który miejsce trzyma, i gracz czyta je, zanim zmieni to,
    co miejsce trzyma (D-461).
  - Komórki to komórki wyboru wspólnej kontrolki, te same, których używa wybór czynności w edytorze
    programu (reguła States of shared controls, D-288), tu na tle `panel` w bloku wyboru na `highlight`: jedna na każdy przedmiot liczony w sztukach,
    który jest w skrzynce i pasuje do miejsca, z ikoną przedmiotu rysowaną maską w kolorze nazwy obok
    (D-291, D-43), nazwą i liczbą sztuk w skrzynce — „4 × patyk” — obie w roli nazwy, oraz jedna na
    każdy egzemplarz rodzaju trzymanego egzemplarzami, który jest w skrzynce i pasuje do miejsca, z
    tą samą ikoną i ze słowami jego rodzaju, jak w wierszach zużycia, czyli z nazwą i liczbami
    egzemplarza — „Tłuk — 19/19 ciosów, 11 obrażeń” — w roli nazwy; komórek jest tyle, ile egzemplarzy, więc dwa tłuki to dwie komórki, a
    nie „2 × tłuk”. Komórki stoją w kolejności rodzajów z danych gry, a komórki egzemplarzy jednego
    rodzaju w kolejności, w jakiej egzemplarze przybyły do skrzynki, nie w kolejności ich obrażeń ani
    zużycia (D-474). Wybór komórki egzemplarza przenosi do miejsca ten egzemplarz, nie pierwszy z jego
    rodzaju. Gdy miejsce coś trzyma, stoi też komórka „Zdejmij” bez ikony, bo ikonę ma każda czynność
    programu (D-291), a „Zdejmij” czynnością programu nie jest. Przedmiotu ani egzemplarza, którego nie
    ma w skrzynce, wybór nie pokazuje.
  - Komórka, której nie da się wybrać, jest wyszarzona z powodem w `text-secondary`, jak wyszarzona
    komórka wyboru w oknie reguły (D-289): „Zdejmij” z powodem „skrzynka pełna”.
  - Gdy do miejsca nic ze skrzynki nie pasuje, stoi jedno zdanie „W skrzynce nie ma nic, co tu
    pasuje.” w `text-secondary`, jak puste listy ekranu Mapy, a przy zajętym miejscu obok niego
    komórka „Zdejmij”.
- Kafelek jest wspólną kontrolką (D-44, D-461): rodzajem wspólnego przycisku z
  `src/browser/view/controls/react-button.tsx`, nigdy `<button>` ekranu z klasą własną; jego
  wygląd stoi we wspólnym arkuszu `src/browser/styles.css`, a stany pokazuje strona wszystkich stanów
  (reguła States of shared controls). Ekran daje mu tylko miejsce w układzie zakładki. W układzie
  telefonu kafelek i komórka wyboru trzymają cel dotyku `--touch-target-min` (reguła Everything is
  done by touch, and every control holds the touch target), a kafelek, który jest kwadratem, ma
  oba boki co najmniej tej wielkości; słowa komórki egzemplarza są dłuższe niż nazwa przedmiotu
  liczonego w sztukach, więc łamią się między słowami w jej ramce, a komórka nie jest przez to
  niższa niż ten cel; ludzik z kafelkami po obu jego stronach mieści się przy obszarze strony 360 px w
  szerokości zakładki i nic się nie przewija w bok (reguła Nothing scrolls to the side in the phone
  layout, and no text crosses its frame). Reguły układu telefonu zakładki sprawdza agent w
  przeglądarce, nie test (reguła Two layouts and one threshold between them).
- Zakładka „Umiejętności” stoi, dopiero gdy gracz zna drzewo (D-199). Tylko przy postaci przejścia ręcznego,
  które stoi w grze niezakończone, na jej górze, tuż pod jej nazwą, stoi w `text-secondary`, jako
  wyjaśnienie (D-40), zdanie D-287 o tym, od kiedy kupiony stopień działa, a cofnięty przestaje działać
  (D-200, D-492). Przy innej postaci zdania nie ma: „Restart” jej nie dotyczy.
- Wiersz drzewa (D-199) stoi w kolumnach `36px minmax(160px, 1.4fr) auto minmax(120px, 1fr) auto auto`, z
  odstępem 14 px, z 12 px nad i pod treścią wiersza i z linią w `divider` pod wierszem, a cały wiersz stoi na
  `highlight` pod kursorem (D-40): zwijak (D-500), z nazwą drzewa jako nazwą dostępną, który mówi
  `aria-expanded` (D-44); nazwa w `text-strong`, zaraz po niej „+{n} pkt czeka w pętli” w `text` w rozmiarze
  drobnym, nie w `positive` (D-39); „poziom {p}” w `text-secondary`; pasek wprawy; „{wprawa} / {próg}” albo
  „najwyższy” w `text-secondary` w rozmiarze drobnym; „{k} pkt” w `text-strong`, tylko gdy są punkty. Pasek
  wprawy ma 6 px grubości, `calc(var(--bar-width) * 3)`, z promieniem 3 px: trzykrotność `--bar-width`, dwa
  razy tyle co pasek wymagania w nagłówku ekranu przejścia (3 px), tak jak pasek nad głową maga (6 px);
  ciemniejszy tor i jasne wypełnienie, bez zieleni, jak pasek niespełnionego wymagania w nagłówku przejścia,
  ale tor w `text-disabled`, bo tor w `highlight` ledwo widać na tle strony, na którym drzewo stoi, bez karty — z
  co najmniej 2:1 wobec `page`, `panel` i `highlight`, teł, na których stoi, co pilnuje test kontrastu (D-42), a
  wypełnienie w `text` (D-40). Kliknięcie w dowolne miejsce
  wiersza rozwija albo zwija drzewo, a klawiatura dochodzi do zwijaka, który robi to samo Enterem albo
  Spacją, jak każdy przycisk. Stany zwijaka podaje reguła States of shared controls: error, empty i loading
  go nie dotyczą, bo nie ma wpisu, listy i nie czeka na serwer. Każde wejście na ekran zaczyna ze zwiniętymi
  drzewami. W układzie telefonu wiersz stoi w kolumnach `36px 1fr auto`, z paskiem pod nazwą na szerokość
  dwóch ostatnich kolumn, bez poziomu i bez liczb wprawy, a zwijak ma 40 px.
- Gałęzie rozwiniętego drzewa stoją pod jego wierszem jako kafelki w rzędach (D-199, D-496), 38 px od lewej
  krawędzi zakładki w układzie komputera i bez wcięcia w układzie telefonu: rząd za
  rzędem od najniższego poziomu, każdy pod nagłówkiem grupy „od poziomu {n}” w `text-strong`
  w rozmiarze treści, bez belki (reguła Section headings, group headings and cards). W rzędzie kafelki stoją obok siebie, tyle, ile zmieści obszar, w kolumnach równej
  szerokości, wspólnych dla rzędów, i są w jednym rzędzie równej wysokości; w układzie telefonu stoją
  jeden pod drugim. Kafelek to blok obrysowany cienką linią w `divider`, nie kontrolka: nazwa gałęzi
  w `text-strong`, obok niej kropki stopni w `text`, kupione „●” i niekupione „○”, które czytnik
  ekranu czyta jako „stopnie {r} z {m}”; opis z danych w `text-secondary`; przy gałęzi-liczbie
  „teraz {wartość} → po kupnie {wartość}” w `text`, a przy kupionej w pełni sama „teraz {wartość}”;
  „cena {c}” w `text-secondary`, póki jest następny stopień; na dole dwa wspólne przyciski,
  „Kup” jako akcja sekcji (D-274) i „Cofnij” jako zwykły przycisk (D-199, D-492); wyłączone „Kup”
  traci akcent. Słowa łamią się w kafelku, a nic nie wychodzi poza jego ramkę.
- Rząd, do którego poziom drzewa nie sięga (D-494), jest wyszarzony, a jego nagłówek jest powodem:
  nagłówek w `text-secondary`, jak powód wyszarzonej komórki wyboru, ramki kafelków przerywane
  i w `text-disabled`, nazwa i kropki w `text-disabled`, a opis, „teraz → po kupnie” i cena
  w `text-secondary`, bo `text-disabled` nie ma kontrastu, przy którym da się je przeczytać (D-42),
  a gracz ma widzieć, co otworzy dalszy poziom.
- „Kup” jest wyłączone, gdy brak punktów, gałąź jest pełna, poziom drzewa nie sięga jej poziomu
  (D-494) albo przejście ręczne trwa, ani nie czekając w pauzie, ani się nie skończywszy (D-199,
  D-200); przy przejściu, które czeka albo się skończyło, „Kup” działa (D-287). „Cofnij” stoi przy
  każdej gałęzi, także przy takiej, której stopnia nie kupiono, i jest wyłączone przy gałęzi bez
  kupionego stopnia oraz wszędzie tam, gdzie gra odmawia kupna (D-200): zdejmuje ostatni kupiony
  stopień i zwraca punkty, których ten stopień kosztował, bez innego kosztu. Gdy „Kup” albo
  „Cofnij” z fokusem klawiatury po naciśnięciu samo się wyłącza, fokus przechodzi na drugi przycisk
  tego kafelka. W układzie telefonu „Kup” i „Cofnij” trzymają cel dotyku `--touch-target-min`, a nic
  nie przewija się w bok.
- Ekran nie wnosi nowej roli ani znaczenia roli; `highlight`, `control-border` i `accent` stoją na nim w
  użyciach, które podają D-40 i D-499. Długości, które nie są wymiarem układu, stoją w pliku tokenów (reguła
  No value in place of a design token).

### Program editor

- **Decision:** D-288 · D-289 · D-290 · D-291 · D-292 · D-293 · D-296 · D-306 · D-350 · D-93 · D-57 · D-279 · D-39 · D-40 · D-43 · D-308 · D-309 · D-310 · D-396 · D-274 · D-499 · D-500
- **Invariant:** none
- **Good:** Wiersz reguły 1.2 w liniach: „(” w kolumnie nawiasu przy „Temperatura poniżej 36,5 °C”, pod nim „lub” przy „Zostało mniej niż — ognisko 20 min)”, obie linie z linią nawiasu po lewej, i „i” przy „Mam co najmniej 1 szt. · Szczapa”, warunki w `text`, a pod nimi „→” w `text-label` i „Zasil — Szczapa” w `text-strong`, za czynnością czas i „Wykonano 3×” w `text-label` w rozmiarze podpisu, rozdzielone „·”; nagłówek grupy z numerem i nazwą w `text-strong` w rozmiarze nagłówka, obok „3 reguły” w `text-label`, pod nimi warunek w liniach, a reguły wcięte pod nagłówkiem, z cienką linią w `divider` między nimi; linia upuszczenia w kolorze napisu „tu wyląduje”; na początku nagłówka grupy reguł zwijak, przed uchwytem, w obu układach; w nagłówku grupy „↑” i „↓” w układzie komputera, a w układzie telefonu nagłówek z samym zwijakiem, uchwytem i tekstem i wiersz reguły z samym tekstem; „+ reguła” i „+ dodaj grupę” z tekstem i ramką w `accent`; dotknięcie środka wiersza reguły albo nagłówka grupy, jego tekstu i jego wolnego pasa otwiera je; wiersz reguły, która wygrywa teraz, na `rule-winning` z paskiem w `positive` po lewej, a reguła, która nie może ruszyć, z paskiem w `warning` i powodem „tu nie leży mech” w `warning`.
- **Bad:** Warunek w wierszu albo w nagłówku w `text-secondary`, jak dopisek, albo czynność w `text`, w jasności warunku; warunek z kilku warunków jednym ciągiem w wierszu albo w nagłówku; czynność w linii ostatniego warunku zamiast pod warunkami; „(” w tekście pierwszego warunku nawiasu, który ma własną kolumnę, tak że ten warunek zaczyna się w innym miejscu niż następne; nagłówek grupy w rozmiarze i jasności wiersza reguły; reguły równo ze swoim nagłówkiem albo bez linii między nimi; w układzie komputera przyciski wiersza w osobnej linii pod tekstem; nowa barwa dla wiersza pod kursorem albo linia upuszczenia w `selected` obok napisu w `text-strong`; `highlight` pod kursorem na wierszu reguły, która wygrywa teraz; pasek stanu w kolorze tekstu obok; znaki stanu przy programie zapisanym; grupa, którą w układzie telefonu przesuwa wyłącznie przeciąganie uchwytem; „↑”, „↓” albo „Usuń” w wierszu reguły w układzie telefonu; przycisk wiersza albo nagłówka stojący pod jego środkiem, tak że dotknięcie środka przesuwa regułę zamiast ją otworzyć; zwijak grupy po prawej stronie nagłówka albo bez własnego pola 48 × 48 px w układzie telefonu; kliknięcie nagłówka poza zwijakiem, które zwija grupę; „+ reguła” albo „+ dodaj grupę” zwykłym przyciskiem; powód wyszarzonej komórki przecięty w środku słowa.

Edytor programu stoi na ekranie Programy i na ekranie przejścia (D-288).
Wygląd jego części bierze się z ról tabeli Roles i z wartości pliku tokenów;
znaki stanu (D-308) mają własne role tła, `rule-winning` i `rule-running`,
oraz pasek stanu o grubości `--bar-width`, opisane niżej.

- Wiersz reguły: numer (D-292), warunek w liniach (punkt niżej) i w ostatniej
  linii „→” z czynnością, także przy warunku z jednego warunku, więc czynności
  wszystkich reguł stoją w jednej kolumnie; przy obszarze strony 360 px zdanie
  w jednej linii i tak łamało się po „→”. Numer stoi w osobnej kolumnie przed
  liniami, o najmniejszej szerokości `--space-xl`, więc tekst każdej reguły
  zaczyna się w tym samym miejscu, a druga linia wraca pod tekst. Warunek jest
  w `text`, bo to treść do przeczytania, a nie dopisek (D-40); słowa łączników,
  „→” i numer w `text-label`; czynność w `text-strong` o wadze
  `--font-weight-emphasis`, więc łącznik, warunek i czynność mają trzy stopnie
  jasności. Ikona czynności stoi przy czynności i jest rysowana maską w kolorze
  tekstu obok (D-291, D-43). Za czynnością stoją powód, gdy reguła nie może
  ruszyć, a po nim czas wykonania (D-293) i licznik „Wykonano {n}×” (D-93),
  oba w `text-label` w rozmiarze podpisu, `--font-size-label`, rozdzielone „·”;
  w wąskim wierszu przechodzą pod czynność razem. Wiersz otwarty stoi na tle
  `highlight`, a wiersz pod kursorem też, o ile nie ma tła stanu, z tekstem
  w ich własnych rolach (reguła Every background with its text); w układzie
  telefonu na urządzeniu, które nie najeżdża, wiersz nieotwarty nie dostaje tła
  pod kursorem (reguła Two layouts and one threshold between them). Liczba
  z ułamkiem w zdaniu reguły stoi z przecinkiem dziesiętnym, jak temperatura
  w wierszu ciała (D-57): „Temperatura poniżej 36,5 °C”.
- Linie warunku (D-288), w wierszu reguły i w nagłówku grupy: każdy warunek
  z zamkniętej listy w osobnej linii. Przed tekstem stoi kolumna na każdą listę,
  w której warunek jest, wszystkie jednej szerokości, ze słowem łącznika, „i”
  albo „lub”, przy prawym brzegu; pierwsza część listy słowa nie ma. Kolumna
  nawiasu ma po lewej linię o grubości `--bar-width` w `text-label`, jak nawias
  w oknie (D-40); przy jego pierwszym warunku stoi w niej „(” w kolorze
  warunku, a „)” stoi za tekstem ostatniego. Nawias stoi więc wcięty o jedną
  kolumnę, a jego warunki zaczynają się w jednym miejscu. Tekst, który się nie
  mieści, łamie się pod swoim początkiem. Kolumny dochodzą do czwartej listy,
  licząc cały warunek jako pierwszą, jak wcięcie w oknie, bo przy obszarze
  strony 360 px piąta zostawia tekstowi za mało szerokości (D-396). Warunki
  głębszej listy stoją w tych samych czterech kolumnach, a „(”, dla którego
  nie ma tam miejsca, stoi na początku tekstu, więc głębokość pokazują
  nawiasy.
- Znaki stanu (D-308, D-309, D-310) stoją tylko przy kopii przejścia, w
  przejściu ręcznym i na ekranie po jego końcu, nigdy przy programie
  zapisanym, na ekranie Programy ani w pętli zarobkowej. Wiersz reguły, która
  wygrywa teraz, stoi na tle `rule-winning`, a reguły, której czynność trwa,
  gdy wygrywa inna, na tle `rule-running`; wiersz pod kursorem zachowuje
  takie tło, a wiersz otwarty stoi na `highlight` w jego miejsce. Przy
  każdym wierszu reguły i nagłówku grupy po lewej stoi pasek o grubości
  `--bar-width`: w `positive`, gdy warunek jest spełniony i reguła może
  ruszyć (grupa: któraś jej reguła), w `warning`, gdy warunek jest
  spełniony, ale ruszyć nie może, w `condition-unmet`, gdy warunek nie jest
  spełniony; pasek zostaje przy wierszu otwartym. Paski reguł są wcięte razem
  z wierszami, więc paski grupy i jej reguł stoją w dwóch kolumnach. Powód,
  jeden, stoi w wierszu przy czynności w `warning`.
- Nagłówek grupy reguł stoi wyraźnie inaczej niż wiersz reguły: numer i nazwa,
  jego nagłówek, w `text-strong` w rozmiarze `--font-size-heading` i wadze
  `--font-weight-emphasis`; obok nazwy liczba reguł i suma „Wykonano”
  w `text-label` w rozmiarze podpisu, rozdzielone „·”; pod nimi warunek
  w liniach, w `text`, którego pierwsza kolumna jest szersza o wcięcie reguł,
  więc warunki grupy i jej reguł zaczynają się w jednym miejscu.
- Reguły grupy stoją wcięte pod jej nagłówkiem, o `--space-m` w układzie
  komputera i o `--space-s` w układzie telefonu, a na tym samym wcięciu
  „+ reguła” i „Pusta grupa — przepuszcza dalej.” w `text-secondary`. „+ reguła”
  i „+ dodaj grupę” to akcje sekcji, a „Zapisz w programie” niezapisanych zmian
  kopii to przycisk główny (D-274; reguła Main button, secondary action and tab). Wiersze
  reguł rozdziela cienka linia w `divider` o grubości `--frame-width`, w obu
  układach, bo bez niej nie widać, gdzie kończy się jedna reguła, a zaczyna
  następna. Grupy rozdziela taka sama linia, z odstępem `--space-l` po
  ostatniej części grupy i `--space-m` nad następnym nagłówkiem; odstęp należy
  do grupy, więc reguła przeciągnięta nad nim ląduje w niej.
- W układzie komputera w nagłówku każdej grupy stoją strzałki „↑” i „↓” oraz
  „✕”, które usuwa grupę, a w wierszu reguły „↑”, „↓” i „Usuń”, na prawym końcu,
  w pierwszej linii, a tekst łamie się przed nimi w swojej kolumnie; w układzie
  telefonu stoją one w oknie grupy i w oknie reguły (reguła The window of a
  rule and of a rule group), „✕” grupy jako „Usuń z regułami” (D-288, D-296).
  „↓” przesuwa grupę o jedno miejsce w dół, „↑” o jedno w górę, tak jak
  strzałki reguły, „↑” wyłączona na pierwszej grupie, a „↓” na ostatniej
  (D-288). Uchwyt grupy i uchwyt reguły zostają w obu układach; przeciąganie
  uchwytem jest dla myszy komputera, więc żadna czynność nie ma tylko
  przeciągania (reguła Everything is done by touch, and every control holds
  the touch target). Strzałki są wspólnymi przyciskami i trzymają minimum celu
  dotyku tak samo jak każdy przycisk.
- Wiersz reguły i nagłówek grupy otwiera dotknięcie albo kliknięcie w dowolnym
  miejscu poza ich przyciskami, także na uchwycie, bo przeciągnięcie uchwytem
  kliknięcia nie daje (D-306, D-296). Tekst wiersza — uchwyt, numer, warunek,
  czynność, powód, czas, licznik; w nagłówku uchwyt, numer, nazwa, liczba reguł,
  licznik, warunek — stoi w elemencie, który sam przyjmuje kliknięcie i nie
  zawiera przycisku, a przyciski stoją obok niego: za nim strzałki „↑” i „↓”
  razem, przed pozostałymi, a w nagłówku grupy także przed nim zwijak
  (`rule-list-body`, `rule-list-arrows`, `rule-list-controls`
  w `src/browser/view/rule-list.tsx`); przerwa przed strzałkami, przerwa między
  dwoma przyciskami i odstęp między grupami przycisków to też takie elementy
  (`rule-list-gap`). Powód: Chromium oddaje dotknięcie, które ląduje
  o kilka pikseli od przycisku, temu przyciskowi, o ile pod palcem nie leży
  element, który przyjmuje kliknięcia i nie ma w sobie przycisku, a sam wiersz,
  w którym stoją przyciski, pomija; bez takiego elementu dotknięcie tekstu obok
  strzałek przesuwałoby regułę, a dotknięcie wolnego końca linii tekstu nad
  „Usuń” albo „✕” usuwałoby regułę albo grupę zamiast ją otworzyć.
- Zwijak grupy (D-500) stoi w obu układach na początku nagłówka, przed
  uchwytem, i tylko on zwija grupę; kliknięcie w inne miejsce nagłówka otwiera
  okno grupy (D-296), a cały nagłówek bierze `highlight` pod kursorem. W układzie
  telefonu zwijak ma 40 px, a cel dotyku trzyma jego własne pole 48 × 48 px
  wokół kwadratu (D-396).
- W układzie telefonu wiersz reguły to sam tekst, a nagłówek grupy to zwijak
  i tekst. Powód: przyciski w osobnej linii pod
  tekstem brały chybione dotknięcia — dotknięcie w marginesie na prawo od
  „Usuń” usuwało regułę, dotknięcie pod ostatnią regułą grupy przenosiło ją do
  następnej grupy — więc stoją w oknie, jak w starym Loopie. Żadne miejsce
  wiersza ani nagłówka poza przyciskiem nie jest gołym wierszem: tekst jest
  pudełkiem na całą linię, jego dopełnienie zastępuje dopełnienie wiersza,
  a w nagłówku dwu- i trzywierszowym pas nad i pod polem zwijaka też należy do
  elementu, który przyjmuje kliknięcie i nie zawiera przycisku, bo dotknięcie
  w gołym nagłówku obok zwijaka zwijałoby grupę zamiast otworzyć jej okno
  (D-296). Wiersz i nagłówek trzymają cel `--touch-target-min`.
- Okno reguły i okno grupy podaje reguła The window of a rule and of a rule group.
  Podpisy jego pól są w `text-label`; komórki jego wyboru podaje reguła States of shared
  controls. W układzie telefonu wybór każdego pola stoi w dwóch kolumnach, jak warunki
  (D-290), bo przy czterech komórka ma około 70 px, za mało na słowo „niewykupiona” w
  powodzie wyszarzonej komórki; strzałki klawiatury idą po kolumnach, które siatka
  rysuje, a nie po stałej liczbie (`drawnColumns` w `src/browser/view/rule-pick.tsx`).
- Linia upuszczenia — linia, która pokazuje, gdzie wyląduje przeciągana reguła
  albo grupa reguł — ma napis „tu wyląduje” w `text-strong`, a sama linia bierze
  kolor tego napisu (D-279, reguła A line at a text takes the colour of that
  text).

Przegląd zmiany edytora czyta role każdej jego części wobec tej reguły.

### The window of a rule and of a rule group

- **Decision:** D-288 · D-296 · D-306 · D-311 · D-350 · D-303 · D-302 · D-44 · D-370 · D-39 · D-40 · D-43 · D-47 · D-396 · D-482 · D-280 · D-173 · D-486 · D-491 · D-279 · D-42 · D-499 · D-501
- **Invariant:** none
- **Good:** Dotknięcie wiersza „1.2” otwiera tuż pod nim okno „Reguła 1.2 w grupie „Ogień”” w ramce w `accent`, z włączonym przełącznikiem „Opisy” o torze w `accent`, które leży na wierszach „1.3” i niżej, a wiersz „1.1” nad oknem i wiersze pod jego dolną krawędzią da się dotknąć; w układzie telefonu na dole okna, pod linią w `divider`, „↑” i „↓” z lewej i „Usuń” w `danger` z prawej, z dala od „✕” w nagłówku okna; Escape w polu liczby potwierdza wpisaną liczbę i zamyka okno, a fokus wraca na wiersz; po „Pokaż podpowiedzi od nowa” wybór „Zapal — ognisko” stawia pod nagłówkiem okna podpowiedź 7, która stoi w nim także po wyborze innej czynności, aż okno się zamknie; w oknie reguły „Mam co najmniej 5 szt. · Patyk i Mam co najmniej 2 szt. · Jagoda → Wytwórz — Nóż z kła” „W nawias” pod przełącznikiem bierze cały warunek w nawias „wszystkie” w nowej liście „którykolwiek”, a „+ warunek” pod tą listą dokłada wiersz od razu do niej, więc „Mam co najmniej 1 szt. · Szczapa” staje obok nawiasu bez przełączania; pod otwartym wierszem warunku „↑”, „↓”, „W nawias” i „Usuń warunek” w `danger`, także w układzie komputera.
- **Bad:** Okno w ramce `divider`, które czyta się jak ciąg dalszy kolumny programu; „Opisy” jako przycisk wybrany w grupie zamiast przełącznika ustawienia; cień okna, który przyciemnia wiersze pod jego dolną krawędzią poniżej progu ich tekstu; okno z przygaszoną zasłoną albo z `aria-modal`; Tab, który trafia w przycisk wiersza pod oknem; okno na środku ekranu albo nad światem; wiersze pod oknem zepchnięte w dół; okno, które wychodzi poza obszar programu na zakładki „Kronika” i „Teren”; „✕” jako przycisk, który usuwa grupę w jej oknie; strzałki albo „Usuń” samej reguły albo grupy w oknie w układzie komputera; kontrolki wierszy warunku tylko w układzie telefonu albo pod nazwami „W górę”, „W dół” i „Usuń” reguły; „Usuń warunek” jedynego wiersza, które zostawia warunek pusty; strzałka wiersza, która wchodzi do nawiasu obok; po usunięciu wiersza fokus na stronie; podpowiedź 7 w oknie otwartym na regule, która już zapala ognisko, bez wyboru gracza, albo znikająca z okna, gdy gracz wybierze potem inną czynność.

Okno reguły i okno grupy to `section.rule-panel` z `src/browser/view/rule-panel.tsx`; to, co
czyni z niego okno — nagłówek z przełącznikiem „Opisy” i „✕”, zdanie grupy, dolny pasek
i wyłączenie wierszy pod nim — stoi w `src/browser/view/rule-window.tsx`, pole „Warunek” w
`src/browser/view/condition-field.tsx`, a jego wygląd w `src/browser/program-panel.css`.

Gdzie stoi i co przykrywa:

- Stoi tuż pod wierszem reguły albo nagłówkiem grupy, który je otworzył, a pod nagłówkiem
  zwiniętej grupy, gdy wiersza jego reguły nie widać (D-288, D-350). Miejsce okna w liście nie
  ma wysokości, więc lista pod nim się nie zmienia; okno ma wysokość swojej treści i leży na
  wierszach niżej, jako warstwa (`position: absolute`).
- Szerokość bierze z obszaru programu, najbliższego pudełka z pozycją: nad kolumną programu
  w układzie komputera, nad edytorem na ekranie Programy, na szerokość ekranu w układzie telefonu
  (D-288, D-311). Na ekranie przejścia świat zostaje widoczny, a przejście biegnie dalej.
- Wiersze nad oknem i pod jego dolną krawędzią widać i dotyka się ich jak bez okna: wiersz otwarty
  zostaje na `highlight` (D-308), a dotknięcie innego wiersza przenosi okno na tamtą regułę (D-306).
  Każdy wiersz, nagłówek, „+ reguła”, „+ dodaj grupę” i zdanie pustej grupy, które leżą pod oknem,
  dostaje na czas okna atrybut `inert`, więc nie sięga do nich ani Tab, ani mysz. Gdy okno sięga
  niżej niż koniec listy, lista rośnie do jego dolnej krawędzi (`min-height`, wymiar układu, którego
  D-43 nie liczy), więc okno nie leży na niczym poza listą i stosem podpowiedzi samouczka kolumny
  programu.
- Okno w kolumnie programu leży nad stosem podpowiedzi tej kolumny, nie pod nim; co wtedy jest
  schowane i poza zasięgiem, mówi reguła Hints of the tutorial.
- Okno nie ma zasłony ani `aria-modal` i nie zatrzymuje fokusu, jak okno końca przejścia (D-370),
  bo wiersze nad nim i pod nim zostają dostępne. Odchodzi od tamtego wzoru w jednym: jest warstwą
  nad częścią listy, którą D-370 odrzucił dla okna końca przejścia, bo klawiatura sięgałaby pod
  warstwę, a przyciski spadałyby pod dolną krawędź okna przeglądarki. Tu warstwa stoi pod wierszem,
  który ją otworzył, lista rośnie, żeby ją pomieścić, a wiersze pod nią są `inert`.
- Okno należy do obszaru programu: póki stoi okno końca przejścia, nie widać go razem z tym
  obszarem, a po zamknięciu okna końca przejścia stoi takie, jakie było. Gdy „Zakończ” albo
  „Otwarte: {mapa} →” stawia pytanie „Zapisać, odrzucić, wrócić?”, okno się zamyka, żeby pytanie
  było widać i żeby wzięło fokus (D-311).

Jak wygląda:

- Tło `panel`, tekst w `text`, ramka w `accent` o grubości `--frame-width`, róg zaokrąglony
  o promieniu 10 px (D-40, D-499). Okno leży
  na kolumnie, która też stoi na `panel`, więc ramka w `divider`, prawie w kolorze tła, zlewała je
  z kolumną; bursztynowa ramka mówi, że to warstwa nad listą, a pod nią leżą wiersze. Okno nie rzuca
  cienia, inaczej niż okno nad ekranem w starym Loopie: wiersze pod jego dolną krawędzią zostają
  dostępne, a cień przyciemniałby ich tekst poniżej progu D-42.
- Nagłówek w `text-strong`: „Grupa {n} „{nazwa grupy}”” albo „Reguła {n.m} w grupie „{nazwa grupy}””,
  z nazwą zapisaną w grupie, a przy nazwie pustej albo z samych spacji „Grupa {n}” i „Reguła {n.m}”.
  Nazwę wpisał gracz, więc łamie się w nagłówku (reguła A name typed by the player breaks in its
  row). Obok, na prawym końcu nagłówka, przełącznik „Opisy” i za nim „✕” z etykietą „Zamknij okno”.
- Przełącznik „Opisy” (D-486) to wspólny przełącznik ustawienia (D-501), z napisem „Opisy” i
  `aria-pressed`: włączony ma ramkę w `selected`, tor wypełniony `accent`, gałkę w `on-accent`
  i napis w `text-strong`, wyłączony — ramkę w `control-border`, tor w `text-disabled`, gałkę
  i napis w `text-secondary` (reguła States of shared controls). To jedno ustawienie dla okna reguły i okna grupy w obu panelach programu, domyślnie
  włączone i zapamiętane w przeglądarce. Włączony stawia pod nazwą każdej komórki wyboru czynności,
  warunku i przedmiotu, także przedmiotu jako celu czynności albo warunku, jej opis z danych (reguła
  States of shared controls); miejsca wyposażenia, cele „Puste”, opisu nie mają. Przełączenie nie
  zmienia reguły, nie zamyka okna i nie przenosi go na inne pole. Stoi w nagłówku w obu układach, nie
  w dolnym pasku układu telefonu, bo niczego w regule nie zmienia, a w układzie telefonu trzyma cel
  dotyku jak każdy przycisk; nagłówek, który się nie mieści, łamie się przed nim.
- Pod nagłówkiem okna kopii zdanie „Zmiana zeruje passę tego przejścia.” w `text-secondary`
  (D-302); okno grupy ma pod swoim warunkiem zdanie „Gdy warunek grupy nie jest spełniony, program
  pomija wszystkie jej reguły.” w `text-secondary`, jako wyjaśnienie (D-40).
- Po „Pokaż podpowiedzi od nowa” (D-280) podpowiedź 7 staje także w oknie reguły, tuż pod jego
  nagłówkiem, a w oknie kopii pod zdaniem D-302, na polach okna (D-482; reguła Hints of the
  tutorial). Jej drugie miejsce zaczyna się, gdy gracz wybierze wśród czynności otwartego okna
  reguły, na ekranie przejścia albo na ekranie Programy, wytwarzanie, zapalanie albo zasilanie
  ogniska — cokolwiek jest celem tej czynności — a podpowiedzi zostały przywrócone i podpowiedź 7
  nie jest pokazana; okno otwarte na regule, która już ma jedną z tych czynności, wyborem nie jest.
  Raz zaczęta, podpowiedź 7 stoi w tym oknie, aż okno się zamknie — przez jego „✕”, przez Escape,
  przez usunięcie jego reguły albo przez pytanie D-173 — jakąkolwiek czynność gracz potem wybierze;
  przejście okna na inną regułę i wyjście gracza z ekranu przy otwartym oknie niczego nie kończą.
- W układzie telefonu na dole okna stoi pasek oddzielony linią w `divider`: „↑” i „↓” z lewej,
  z prawej „Usuń” w oknie reguły i „Usuń z regułami” w oknie grupy, oba przyciskami niszczącymi
  (D-44, D-296), z dala od „✕” w nagłówku, które zamyka okno. „↑” i „↓” przesuwają regułę albo
  grupę jak strzałki wiersza i nagłówka, okno idzie za nią, a fokus zostaje na strzałce, albo
  przechodzi na drugą, gdy naciśnięta stała się wyłączona. Usunięcie działa od razu (D-303), zamyka
  okno i oddaje fokus wierszowi, który stoi na miejscu usuniętego, albo wierszowi przed nim, albo
  nagłówkowi grupy; po grupie — nagłówkowi grupy na jej miejscu, przed nią albo „+ dodaj grupę”.
  W układzie komputera paska nie ma: strzałki i usuwanie stoją w wierszu i w nagłówku. Kontrolki
  wierszy warunku nie należą do paska i stoją w oknie w obu układach (pole „Warunek” niżej).

Pole „Warunek” (D-288, D-306, D-491):

- Pole jest listą. Nad każdą listą z co najmniej dwiema częściami stoi przełącznik „wszystkie /
  którykolwiek”: dwie pigułki wspólnego przycisku (wariant `combiner-pill`), wybrana jak przycisk
  wybrany w grupie (D-44), narysowana nad drugą, żeby jej ramkę w `selected` było widać w całości. Pod nim stoją części
  listy, każda po słowie łącznika listy, „i” albo „lub”, w `text-label`, w kolumnie jednej
  szerokości, więc części jednej listy zaczynają się w jednym miejscu; pierwsza stoi bez słowa.
  Warunek z jednego wiersza to lista tego wiersza, bez przełącznika.
- Wiersz to wspólny przycisk ze zdaniem swojego warunku, szeroki jak jego lista. Otwarty jest naraz
  jeden wiersz, wybrany w swojej grupie: okno otwiera się na pierwszym wierszu w kolejności, w jakiej
  czyta się warunek, wchodząc w nawiasy, a dotknięcie innego wiersza otwiera tamten na wyborze
  warunku. Pod otwartym wierszem stoi wcięte, z linią w `selected` po lewej (D-279), to, co wiersz
  rozwija: wybór warunku, liczba i cel; w oknie reguły po ostatnim z nich okno idzie do czynności,
  a w oknie grupy zostaje na wierszu (D-306). W układzie telefonu to, co wiersz rozwija, zajmuje
  całą szerokość pola, także pod wierszem w nawiasie: cofa się o kolumnę słów i o każdy nawias,
  w którym wiersz stoi, a tłem okna przykrywa tam linie nawiasów, więc komórki wyboru są na każdej
  głębokości tak szerokie jak przy wierszu na górze.
- Nawias, lista w liście, stoi wcięty, z linią po lewej w `text-label`, w kolorze słów łączników
  obok (D-40). Wcięcie rośnie do czwartej listy, licząc cały warunek jako pierwszą, bo przy
  obszarze strony 360 px piąta lista wcięta jeszcze raz wypycha swój przełącznik poza ramkę (D-396).
  Głębsza lista stoi na wcięciu listy, w której jest, jej linia na linii tamtej, a słowo jej
  łącznika nad nią; głębokość pokazują linie w `text-label` u jej góry i dołu, które z linią po
  lewej rysują „[”, i napis „poziom {n}” u góry, w rozmiarze podpisu.
- Pod każdą listą, na jej wcięciu, stoją „+ warunek” i „+ nawias”, małe wspólne przyciski, nigdy
  wyłączone: „+ warunek” dokłada na końcu listy wiersz „Zawsze”, a „+ nawias” nawias z jednym takim
  wierszem, z łącznikiem innym niż łącznik listy; nowy wiersz otwiera się na wyborze warunku z
  fokusem. Zmiana, po której warunek byłby za głęboki dla sprawdzenia programu, niczego nie zmienia
  (D-491).
- Kontrolki wierszy warunku stoją w oknie w każdym układzie, także w układzie komputera, bo warunek
  składa się tylko w oknie (D-288). Na końcu tego, co rozwija otwarty wiersz, stoją razem „↑” i „↓”
  z etykietami „Warunek w górę” i „Warunek w dół” oraz „W nawias”, a po nich „Usuń warunek”; pod
  przełącznikiem listy z co najmniej dwiema częściami stoi jej „W nawias”, z etykietą „Lista w
  nawias”, a na początku nawiasu „Usuń nawias”. „Usuń warunek” i „Usuń nawias” to małe przyciski
  niszczące, „W nawias” — mały zwykły przycisk, a „↑” i „↓” — kwadraty z samym znakiem (D-44). Nazwy różnią się od „W górę”, „W dół” i
  „Usuń” reguły, bo w układzie telefonu stoją w jednym oknie z nimi. W układzie telefonu usuwanie
  stoi na prawym końcu swojej linii, z dala od strzałek i „W nawias”, jak „Usuń” w dolnym pasku
  okna, a każda z tych kontrolek trzyma cel dotyku `--touch-target-min`.
- „W nawias” wiersza bierze go w nowy nawias z samym nim, z łącznikiem innym niż łącznik jego listy,
  a warunek z jednego wiersza liczy się przy tym jako lista „wszystkie”; „W nawias” listy bierze ją
  w nową listę z samą nią, z łącznikiem innym niż jej. Strzałka przesuwa wiersz o jedno miejsce w
  jego liście, a obok nawiasu zamienia się z całym nawiasem i do niego nie wchodzi; na końcach listy
  jest wyłączona, a nawias nie ma strzałek. „Usuń warunek” usuwa wiersz, a „Usuń nawias” nawias z
  tym, co trzyma; nawias, z którego znika ostatnia część, znika razem z nią, a lista na górze, w
  której zostaje jeden wiersz, ustępuje temu wierszowi. „Usuń warunek” jedynego wiersza, po którym
  warunek zostałby pusty, jest wyłączone. „Usuń nawias” nawiasu, który trzyma cały warunek, zdejmuje
  same nawiasy: jego wiersze zostają, z jego łącznikiem, na miejscu listy, która trzymała tylko ten
  nawias, a przycisk zostaje niszczący (D-288). Żadna z tych kontrolek nie pyta (D-303), a każda,
  po której zapisany warunek jest inny, zmienia regułę, także przestawienie wierszy, choć reguła
  działa wtedy tak samo.
- Po „W nawias” i po strzałce ten sam wiersz zostaje otwarty na tym samym polu i idzie za swoim
  nowym miejscem, jak reguła przesunięta strzałką (D-306), a fokus zostaje na naciśniętej kontrolce
  w jej nowym miejscu albo przechodzi na drugą strzałkę, gdy naciśnięta stała się wyłączona. Po
  usunięciu fokus idzie na wiersz, który stoi teraz na miejscu usuniętej części, inaczej na wiersz
  przed nią, inaczej na „+ warunek” jej listy (reguła Focus does not fall to the page); usunięty
  otwarty wiersz ustępuje wierszowi, który dostał fokus, a gdy fokus poszedł na „+ warunek” —
  pierwszemu wierszowi. Po zdjęciu samych nawiasów otwarty wiersz zostaje otwarty na tym samym
  polu, a fokus idzie na pierwszy wiersz, który nawias trzymał. Na ekranie przejścia strona rysuje
  nowy program chwilę później, więc fokus czeka, aż okno go narysuje.

Klawiatura i fokus:

- Korzeń okna ma `role="dialog"` i nazwę z nagłówka przez `aria-labelledby`. Escape czyta korzeń
  okna, nigdy dokument (D-370).
- Okno bierze fokus tak jak panel przed nim: na komórkę otwartego pola albo na pole liczby, nie na
  swój korzeń, bo gracz zaczyna pisać od razu (D-306) — drugie odejście od wzoru okna końca
  przejścia.
- „✕” i Escape zamykają okno i oddają fokus wierszowi reguły, a przy zwiniętej grupie nagłówkowi
  grupy (reguła Focus does not fall to the page); gdy ten wiersz albo nagłówek leży pod ramką
  podpowiedzi, fokus dostaje jej „✕” (reguła Hints of the tutorial). Zamknięcie potwierdza liczbę
  i nazwę grupy wpisane w pole, które ma fokus, tak jak wyjście z pola (D-306).

Reguły układu telefonu okna nie sprawdza test (reguła Two layouts and one threshold between them);
sprawdza je agent w przeglądarce przy obszarze strony 360 px (reguła A change is checked in both
layouts). Strona wszystkich stanów nie ma próbki okna; jego przyciski i przełącznik stoją tam
w swoich stanach.

### Hints of the tutorial

- **Decision:** D-482 · D-40 · D-42 · D-43 · D-44 · D-265 · D-272 · D-288 · D-302 · D-311 · D-396 · D-499 · D-329
- **Invariant:** none
- **Good:** Podpowiedź 6 w ramce w `accent` na tle `panel` tuż pod czterema komórkami wiersza ciała, z tekstem w `text` i „✕” bez ramki na prawym końcu pierwszej linii; leży na plecaku, który stoi tam, gdzie stał, i po „✕” znów da się sięgnąć do tego, co pod ramką; przy obszarze strony 360 px ramka mieści się w szerokości ekranu.
- **Bad:** Podpowiedź w przepływie strony, która spycha wiersz ciała; podpowiedź na tle własnego odcienia albo koloru sygnałowego; ramka w `divider`, w kolorze swojego tekstu albo z cieniem; „✕” w ramce; dwie ramki jedna na drugiej; ramka podpowiedzi 1 na kafelku postaci albo na „Wejdź jako {imię} →”; ramka, która zakrywa pasek menu albo „Pauza” w nagłówku przejścia; ekran z własną ramką podpowiedzi zamiast wspólnej kontrolki; Tab, który trafia w przycisk pod ramką; stos ramek nad oknem reguły, który zakrywa jego „✕”.

Podpowiedź to tu podpowiedź samouczka (D-482), a nie napis w pustym polu. Leży w ramce nad
ekranem, przy elemencie, którego dotyczy, i niczego nie przesuwa: zakrywa część tego, co pod nią,
aż jej chwila minie albo gracz zamknie ją „✕” (D-482). Ramka nie jest obszarem ekranu przejścia,
więc nie zmienia tego, co obszar świata trzyma od góry (D-311). Ramka leżąca nad górą świata nie
jest częścią sceny, a jej tekst stoi na jej tle, nie na obrazie (D-272).

Wygląd. Ekran buduje każdą podpowiedź ze wspólnej kontrolki, ramki podpowiedzi (D-44); jej wygląd
stoi w `src/browser/styles.css` (D-265), jej stany podaje reguła States of shared controls, a jej
próbkę reguła The kitchen-sink page.

- Tło `panel`, jak każdy blok, który leży nad ekranem; ramka w `accent` o grubości
  `--frame-width`, róg zaokrąglony o promieniu 8 px, żeby blok nie zlewał się z grą pod nim (D-40,
  D-499); tekst w `text`. Bez cienia: poza krokiem samouczka, który przyciemnia ekran — dziś każda
  ramka podpowiedzi — cień przyciemniłby tekst pod ręką poniżej progu D-42.
- Ramka stoi o `--space-2xs` do środka od krawędzi bloku, więc po obu jej stronach jest `panel` i
  trzyma ona próg kontrastu także tam, gdzie blok leży na obrazie sceny, jak podpowiedź 2 na górze
  świata; ramka wprost na krawędzi bloku dotykałaby tam kolorów obrazu, wobec których progu nie
  trzyma (D-42).
- „✕” to wspólny przycisk z etykietą „Zamknij podpowiedź” na prawym końcu pierwszej linii
  ramki, bez ramki i bez bocznego odstępu, w wysokości zwykłego przycisku i co najmniej tak szeroki,
  jak wysoki (reguła Main button, secondary action and tab), a tekst łamie się po jego lewej.
- Ramka ma w obu układach szerokość obszaru, w którym leży — świata, programu, kolumny karty
  „Wyślij na wyprawę” albo okna reguły; to wymiar układu, którego D-43 nie liczy.

Miejsca. Numery to numery ośmiu podpowiedzi samouczka; przy każdym stoi jego chwila. Podpowiedź
staje przy takiej chwili, dopóki nie liczy się jako pokazana, więc po „Pokaż podpowiedzi od nowa”
przy następnej, nie tylko przy pierwszej w grze (D-482).

- 1, od otwarcia strony mapy z postacią do „Wejdź jako {imię} →”: przy liście „Program” karty
  „Wyślij na wyprawę”, w kolumnie karty. Górna krawędź ramki leży na górnej krawędzi listy „Program”
  wybranej postaci, więc ramka zakrywa tę listę z oceną zapamiętaną obok niej, „Wejdzie: …” i ostrzeżenie
  o przyciętym planie; kafelki postaci, które leżą nad listą, zostają odsłonięte, żeby dało się wybrać
  postać, i „Wejdź jako {imię} →” zostaje odsłonięte, bo dolna krawędź ramki leży nad jego górną krawędzią
  w obu układach (D-329, D-482).
- 2, w przejściu, o passie: tuż pod nagłówkiem ekranu przejścia, na górze świata.
- 3, przy czekaniu z kopią bez reguły: tuż pod „Teraz”, na „Potem” i wierszu ciała.
- 6, przy marznięciu: tuż pod czterema komórkami wiersza ciała, a gdy stoi otwarte objaśnienie
  wartości, pod nim; leży na plecaku i wierszach pod nim.
- 4 (pasek odkrycia) i 7 (pasek odkrycia, który nazywa ognisko), obie przy pasku odkrycia,
  8 (zmiana kopii) i 5 (dwie reguły w kopii): w jednym stosie w kolumnie programu, tuż pod
  nagłówkiem kopii i jej linią „Niezapisane zmiany.” z przyciskami, a gdy „Zapisz jako nowy
  program” otwarło pole nazwy, pod tym polem, przed „sprawdzane od góry”, na liście reguł, w
  kolejności 4, 7, 8, 5. Pole nazwy stoi przed stosem, nad nim, więc żadna ramka go nie zakrywa i
  gracz wpisuje nazwę bez zamykania podpowiedzi „✕”.
- 7 w drugim miejscu, po przywróceniu podpowiedzi: w oknie reguły, tuż pod jego nagłówkiem,
  a w oknie kopii pod zdaniem D-302, na polach okna; kiedy tam stoi, podaje reguła The window of a
  rule and of a rule group.

Co ramka zakrywa:

- Podpowiedzi, które stoją naraz w jednym obszarze, leżą jedna pod drugą w jednym stosie w miejscu
  najwyższej z nich, nigdy jedna na drugiej.
- Ramka może zakryć to, co stoi pod jej miejscem w jej obszarze, a stos wyższy niż obszar także to,
  co stoi pod obszarem na tym samym ekranie, jak zakładki „Kronika” i „Teren” pod programem
  w układzie telefonu; niczego przy tym nie przesuwa (D-482). Nie zakrywa paska menu ani wiersza
  ostrzeżeń pod nim, nagłówka ekranu przejścia ani innej ramki i nigdy nie sprawia, że strona
  przewija się w bok.
- To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi, tak jak wiersze
  pod oknem reguły (D-288), także pod obszarem ramki; jej „✕” jest w zasięgu klawiatury, myszy
  i dotyku. Gdy fokus ma dostać kontrolka, która leży pod ramką — wiersz albo nagłówek po zamknięciu
  okna reguły albo grupy przez „✕”, przez Escape albo przez usunięcie z dolnego paska okna, po
  przesunięciu albo usunięciu w liście reguł strzałka, przycisk, wiersz albo nagłówek — dostaje go
  „✕” tej ramki, żeby nie spadł na stronę (reguła Focus does not fall to the page); ta kontrolka
  zostaje poza zasięgiem. Na stronie mapy po „Puść w pętlę” fokus dostaje kafelek postaci, na którą
  przeszedł wybór, a gdy żadna postać nie da się wybrać, nagłówek „Wyślij na wyprawę” karty (reguła
  The screen Mapy); żadne z nich nie leży pod ramką podpowiedzi 1, która stoi pod kafelkami i pod
  nagłówkiem karty, więc ramka niczego tam nie przejmuje, a jej „✕” fokusu nie dostaje.
- Póki okno reguły stoi w kolumnie programu, leży nad stosem podpowiedzi tej kolumny: części ramek
  pod oknem są przez nie schowane; „✕” ramki, którego pudełko okno zakrywa całe, jest poza zasięgiem
  klawiatury i myszy, dopóki okno stoi, a „✕”, którego choć część widać, zostaje w zasięgu, bo
  widoczny przycisk, który nic nie robi, przeczy temu, co gracz widzi; ramka niczego wewnątrz okna
  nie wyłącza z zasięgu; ramka liczy się jako ta, która stała na ekranie, tylko póki jakaś część jej
  pudełka leży poza pudełkiem okna, więc ramka, którą okno zakryło całą przez jej chwilę, niczego
  nie zużywa; gdy okno się zamyka, stos stoi znów cały.

W układzie telefonu, przy obszarze strony 360 px, nic nie przewija się w bok, żaden tekst nie
wychodzi poza ramkę, ramka mieści się w szerokości ekranu, także w oknie reguły, a „✕” trzyma cel
dotyku (D-396; reguły Nothing scrolls to the side in the phone layout, and no text crosses its frame
i Everything is done by touch, and every control holds the touch target). Układu telefonu nie
sprawdza test, tylko agent w przeglądarce (reguła A change is checked in both layouts). Przegląd
zmiany podpowiedzi czyta jej wygląd, miejsce i to, co zakrywa, wobec tej reguły.

### The scene of a map run

- **Decision:** D-148 · D-271 · D-272 · D-291 · D-315 · D-316 · D-317 · D-319 · D-320 · D-321 · D-322 · D-349 · D-364 · D-365 · D-366 · D-367 · D-372 · D-373 · D-132 · D-39 · D-40 · D-42 · D-43 · D-396 · D-415
- **Invariant:** none
- **Good:** Plakietka nad głową maga na `panel` z ikoną czynności w `text-strong`, bez tekstu obok, i pod nią paskiem postępu: wypełnienie w `positive` na torze w `highlight`; pauza szarzy całą scenę, a jej ruch stoi; wilk w walce stoi obok maga, a między nimi leży mały obłok kurzu; scena 672 × 304 px w układzie komputera i 336 × 152 px w układzie telefonu przy 360 px, z bokami lekko przyciętymi tylko tam, gdzie szerokości brakuje, a plakietka nad głową czytelna w obu rozmiarach.
- **Bad:** Scena rysowana w ułamku obrazu, na przykład półtora raza, albo w trzykrotności; scena 336 × 152 px w układzie komputera; przycięcie sceny, które chowa maga przy brzegu lasu albo stwora; plakietka nad głową zmniejszona razem ze sceną do rozmiaru trudnego do odczytania; efekt sceny zrobiony dla trzeciego rozmiaru; pasek postępu nad głową maga w `warning` albo w `text-strong`; ikona czynności narysowana wprost na drzewach; tekst, przycisk albo reakcja na kliknięcie na scenie; błysk, który rozjaśnia albo przyciemnia całą scenę na chwilę; plakietka nad głową pod warstwą odcienia; szron pod nią; las w pełnym złocie przy passie wymaganej, a nie dopiero po rozwiązaniu; efekt odkrycia, śmierci albo rozwiązania, który gra od nowa przy każdym ponownym narysowaniu sceny albo w pętli; chłodna warstwa po śmierci z głodu; ruch ognia, gdy gra efekt chwili; obłok szamotaniny, który zakrywa maga i wilka, albo błysk w nim; martwy wilk leżący w scenie do następnej napaści; bieg wilka dłuższy niż 300 ms.

Scena przebiegu mapy to obraz lasu z rekwizytami, ogniskiem, magiem i, w minutach starcia, stworzeniem, które napada: wilkiem, niedźwiedziem albo lisem. Stoi
w `src/browser/view/scene.tsx`, `src/browser/view/scene-memory.ts` i
`src/browser/view/scene-picture.ts`, a jej ruch i szarości w `src/browser/run-screen.css`; nazwy plików obrazków postaci,
stworzeń i zasobów leżą w danych gry, w `src/browser/sim/data/scene.ts`, nie w kodzie
widoku (D-316).
Scena jest obrazem: nie ma na niej tekstu ani przycisku, kod nie daje jej
reakcji na kliknięcie, a cały jej obszar nie błyska (D-272, D-321, D-317).

Scena ma dwa rozmiary, jedną i dwie wielokrotności swojego obrazu 336 × 152 px (D-349): w układzie
komputera 672 × 304 px, a w układzie telefonu większy z dwóch, który mieści się w miejscu sceny, gdy
w szerokości okna liczy się klasyczny pasek przewijania, więc 336 × 152 px przy obszarze strony
szerokim na 360 px. Nie ma skali ułamkowej ani większej
od dwukrotności: piksele obrazu zostają równe, a efekty sceny są robione dla dwóch rozmiarów. Gdy do całego
obrazka brakuje kilku pikseli szerokości, boki sceny są lekko przycięte, a przycięcie nie chowa niczego,
z czym gracz działa, takiego jak mag przy brzegu lasu, stwór albo przedmiot; przycięcie obrazka nie jest
przewijaniem w bok (reguła Nothing scrolls to the side in the phone layout, and no text crosses its frame).
Drugi rozmiar daje reguła w blokach układu telefonu: próg szerokości okna, przy którym mieści się 672 px,
liczony z odstępów układu telefonu i z szerokości klasycznego paska przewijania, którą warunek `@media`
liczy w szerokości okna, i zapisany z tą arytmetyką w komentarzu, jest jedynym progiem `@media`
poza progiem 1280 px (reguła Two layouts and one threshold between them); `width` i `height` tła zostają
672 × 304. Drobne elementy sceny, takie jak ikona na plakietce odkrycia i plakietka nad głową maga,
mają rozmiar własny, niezależny od skali sceny, żeby były czytelne w obu rozmiarach; zmniejszone razem
ze sceną byłyby trudne do odczytania.

Plakietka stoi nad głową maga na tle `panel` (D-320). Niesie ikonę bieżącej
czynności, tę samą co przy regule w wierszu edytora (D-291), w `text-strong`,
choć obok niej nie ma tekstu (D-40, D-43). Pod ikoną stoi pasek postępu tej
czynności: wypełnienie w `positive` na torze w `highlight`, z co najmniej 3:1
wobec tła, na którym stoi (D-39, D-40). Pasek ma grubość `--bar-width` podwojoną,
`calc(var(--bar-width) * 2)` w obu rozmiarach sceny, bo drobny element sceny ma rozmiar własny,
niezależny od jej skali (D-349).
Plakietki nie ma przy czekaniu, w walce,
po śmierci i po rozwiązaniu mapy (D-320, D-322).

Światło sceny ma odcień (D-315, D-316): warstwa `scene-tint` leży nad wszystkim, co scena rysuje —
lasem, rekwizytami, ogniskiem płonącym i wygasłym, magiem, wilkiem, kurzem i lecącą ikoną na jej
plakietce — i pod szronem, plakietkami odkrycia i plakietką nad głową maga, które zostają na własnych kolorach (D-320, D-322).
Plakietka lecącej ikony (D-365) leży więc pod odcieniem i przyjmuje jego barwę, a ikona na niej zostaje
jasna na ciemnej plakietce. Elementy leżą w tej kolejności od dołu: las, rekwizyty, ognisko, kurz, wilk, mag,
obłok szamotaniny, lot ikony, odcień, chłodna warstwa po śmierci z zimna, szron, drobinki światła po rozwiązaniu,
plakietki odkrycia, plakietka nad głową. Plakietka nad głową nie siedzi więc w elemencie maga,
który leży pod odcieniem: jej nośnik to osobny element o tym samym polu i tym samym chodzie co mag.
Warstwa miesza się ze sceną trybem `mix-blend-mode: color`, więc przenosi na scenę barwę i nasycenie,
a jasność obrazu zostawia; jej kolor to mieszanka chłodnego i ciepłego odcienia w `oklch` w proporcji
`t`, a jej krycie idzie liniowo z `t` od krycia chłodnego odcienia do krycia ciepłego. Oba odcienie
i oba krycia to tokeny `--scene-tint-*`, a `t` (`--tint`, od 0 do 1) przychodzi z TypeScriptu jako liczba
w stylu warstwy: żaden kolor nie jest składany z liczb w kodzie (D-43). Jak `t` idzie za passą, kiedy
stoi w pełnym złocie i jak wraca po utracie passy, mówi D-316; długość powrotu stoi w regule powrotu
w `src/browser/run-screen.css`. Utrata passy w toku przejścia daje warstwie nowy element, który startuje od
odcienia, jaki stał, a animacja CSS prowadzi `--tint` do nowej wartości; pod ustawieniem ograniczenia
ruchu odcień pokazuje od razu swój koniec. Powrót, który gracz przerwał wyjściem z ekranu przejścia
(przeglądarka anuluje wtedy animacje ukrytego ekranu), kończy się tak, jak kończy go koniec animacji:
warstwa stoi na odcieniu, do którego szła, i po powrocie na ekran nie gra od początku (D-316, D-317).
W pauzie gracza i przy odkryciu odcień stoi, a powrót po
utracie passy w tym czasie zaczyna się dopiero, gdy scena rusza dalej. Przy śmierci, rozwiązaniu, na
starcie przejścia, po „Restart” i po wczytaniu odcień stoi od razu tam, gdzie stawia go passa albo
rozwiązanie. Odcień i szron leżą w scenie, więc filtr pauzy szarzy je razem z nią, a po rozwiązaniu
scena stoi w pełnym złocie także pod oknem końca przejścia, które „✕” odsłania (D-132).

Płonące ognisko ma dwa stopnie płomienia (D-373): pełny płomień i, w ostatnich minutach palenia,
mniejszy — ten sam płomień na tych samych kamieniach, zmniejszony ręcznie z klatek pełnego w kolorach
paczki Pixel Crawler, w tylu samych klatkach i tym samym takcie. Plik mniejszego płomienia i próg
w minutach palenia stoją w danych sceny; wygasłe ognisko zostaje takie, jakie jest.

Póki trwa Otulina, scena rysuje wokół maga jej poświatę, ciepłą i bez ruchu (D-316, D-317).
To stan sceny, nie efekt zwykłego zdarzenia: stoi tak długo, jak Otulina, nie ma 300 ms ani
żadnego ruchu, więc ani pauza gracza, ani ustawienie ograniczenia ruchu nie mają czego zatrzymywać,
i nigdy nie rozjaśnia ani nie przyciemnia całego obszaru sceny. Scena czyta Otulinę z odczytu stanu
gry, przez zapytanie o nią (`src/browser/view/scene-otulina.tsx`, element `scene-otulina`), więc
poświata stoi też w pauzie i w trzech chwilach, gdy czas stoi, i znika, gdy Otulina się kończy albo
pęka; scena niczego o niej nie pamięta z odczytu do odczytu. Poświata nie ma własnej warstwy
w kolejności warstw wyżej: to dwa pasma jednego koloru, rdzeń i obrzeże wokół niego, narysowane jako
`::before` elementu maga, za jego figurą (`src/browser/run-screen.css`). Leży więc w warstwie maga, pod
odcieniem, który ją koloruje tak jak maga, i pod obłokiem szamotaniny, lotem ikony i plakietką nad głową.
Tak jak szron, poświata składa się z kwadratów jednego piksela sceny na siatce klatki maga, która stoi na
siatce sceny (D-271, D-372): każde pasmo to elipsa o schodkowym brzegu z całych pikseli, piksel należy
do pasma, gdy jego środek leży w elipsie pasma, a elipsa rdzenia ma 60 % półosi elipsy obrzeża. Jej
miejsce stoi w częściach klatki maga, 64 × 64 piksele sceny, więc piksel poświaty jest pikselem sceny
przy obu rozmiarach sceny (D-349): wokół stojącego maga pole 51 na 56 pikseli, po 13 pikseli za bokami
jego figury i po 12 nad głową i pod stopami, a wokół maga leżącego po śmierci pole 68 na 40, które
zostaje przy nim, tak jak zostaje stan Otuliny. Kolor
i dwa krycia to tokeny `--scene-otulina-glow*`. Ich wartości wybrał agent, bo zadanie `czary-maga`
zostawiło je jemu: wybór z 2026-11-30, w granicach D-271 i D-415, oglądany w zbudowanej grze w prawdziwej
przeglądarce przy obu rozmiarach sceny; kolor to wartość `--scene-tint-warm`, ciepłe złoto światła
sceny, które Mariusz wybrał 2026-11-11, a krycia to 0,6 rdzenia i 0,3 obrzeża. Przewodnik nie daje
poświacie najmniejszego kontrastu wobec gruntu ani rekwizytu: ocenia go człowiek przy prośbie o scalenie
(D-415).

Na brzegach kadru leży szron (D-372), nad odcieniem, więc jego kolor nie zmienia się z passą, i pod
plakietką nad głową, nigdy na całym obszarze sceny. Jego grubość w pikselach obrazu sceny, liczba
całkowita, przychodzi z TypeScriptu i idzie za temperaturą ciała tak, jak mówi D-372, a ogrzanie przy
ogniu ją cofa; to piksele obrazu, nie ekranu, więc pełne 16 pikseli to na ekranie 32 px przy scenie
672 × 304 px i 16 px przy scenie 336 × 152 px, a szron stoi w tej samej części kadru w obu rozmiarach (D-372, D-349); przychodzi też wielkość jednego piksela obrazu sceny jako część szerokości i część
wysokości kadru. CSS buduje szron z kwadratów jednego piksela obrazu sceny na jego siatce (D-271),
z masek na czterech elementach: kolor obrysu, kolor wypełnienia i kolory kryształków to tokeny
`--scene-frost-*`. Kształt postrzępionego brzegu stoi w regułach szronu w `src/browser/run-screen.css`:
wzdłuż każdej krawędzi pas pełny nieco cieńszy od szronu, nad nim dwa rzędy zębów o różnych okresach,
na bokach w innych okresach; kryształki to pojedyncze piksele w dwóch kratach o różnych okresach, tylko
w wypełnieniu. Pełna grubość szronu stoi więc tylko na najgłębszych zębach. Obrys, jeden piksel obrazu
sceny, to piksel, który wypełnienie, cieńsze o jeden piksel, zostawia pod wewnętrznym brzegiem każdej
kolumny; przy pierwszym pikselu grubości, tuż po tym, jak ciało odejdzie od 37 °C, stoi
więc sam obrys, w jego ciemnym kolorze, a wypełnienie dochodzi z kolejnymi pikselami. Obrys odcina się
od śniegu, na którym szron leży, kontrastem co najmniej 3:1 (D-271). Test
`tests/view/scene-frost-contrast.test.mjs` pilnuje tokenu obrysu wobec próbek śniegu zmierzonych raz,
pod chłodnym odcieniem, pod pełnym złotem i pomiędzy; zmiana tokenów odcienia, która zmienia śnieg pod
szronem, wymaga nowego pomiaru. Szron nie ma ruchu, więc pod ustawieniem ograniczenia ruchu nie ma
czego wyłączać: każda jego zmiana pokazuje od razu swój koniec.

Ruch daje CSS, bez pętli rysowania: klatki maga i ognia zmieniają się w stałym
takcie, dojście maga na miejsce trwa zawsze tyle samo, niezależnie od tempa gry,
a pasek płynie między odczytami zegara (D-316, D-319, D-320); czasy stoją
w `src/browser/run-screen.css`. Zmiana celu w drodze skręca maga z miejsca, w którym jest.
Mag, który zbiera, schyla się w pętli w tym samym takcie klatek przez całe zbieranie,
od chwili, gdy stanie na miejscu czynności, zwrócony ku rekwizytowi, który zbiera, z danych
gry: ku prawej przy patykach i jagodach, ku lewej przy mchu; przy włóknie, które rekwizytu nie ma,
zwrócony tak, jak stoi (D-364); jego klatki schylenia leżą w osobnym arkuszu z obrazkiem pierwszej klatki, pełnym
schyleniem, na którym mag staje pod ustawieniem ograniczenia ruchu.

Koniec zbierania pokazuje efekt zwykłego zdarzenia, najwyżej 300 ms, bez tekstu (D-317).
Gdy do plecaka przybyła sztuka, z rekwizytu, a przy włóknie spod stóp maga, leci łukiem do jego
tułowia ikona zasobu z danych gry, ta sama co na rysunku mapy, na małej plakietce w tle `panel`,
jak plakietka nad głową; ikona jest maską w `text-strong`, jak ikona nad głową, choć obok niej nie ma tekstu (D-365, D-40, D-43). Gdy „Zbierz” chybi,
przy rekwizycie, a przy włóknie pod stopami maga, staje obłok kurzu z paczki Smoke & Fire
Animated Particle [16x16], przekolorowany na brązy sceny, które odróżniają się od gruntu, na
którym stoi (D-366, D-271). Lot i kurz biegną w CSS z `src/browser/run-screen.css`, każdy 300 ms, kurz
raz przez wszystkie swoje klatki; scena pamięta poprzedni odczyt stanu gry i zdarzenia wywołania,
żeby rozpoznać koniec zbierania i trafienie albo chybienie, i nie zaczyna efektu zaległego: tego, którego
kolej przychodzi przy zatrzymaniu, tego z odczytu, który niesie kilka końców zbierania, i tego z odczytu,
w którym skończyła się też czynność biorąca sztuki z plecaka. Efekt zaczęty stawia przy miejscu, w którym
mag stoi albo do którego idzie w poprzednim odczycie; kończy się i stoi razem ze sceną przy zatrzymaniu,
a nowy zajmuje jego miejsce (D-367). Efekt, którego animację przeglądarka anuluje, bo scena zniknęła —
gracz wyszedł z ekranu przejścia albo stanęło okno końca przejścia (D-370) — kończy się jak przy końcu
animacji i gdy scena wraca, nie gra od początku, bo zaległy efekt przepada (D-367, D-317).

Wilk (D-316, D-148, D-271) stoi w scenie przez minuty starcia, obok maga, tuż za jego sylwetką,
z odstępem z danych sceny: po prawej, a gdy mag stoi przy prawym brzegu i prawa strona wyszłaby poza
kadr, po lewej, odbity. Mag obraca się ku niemu i zostaje tak zwrócony po starciu. Wilk leży pod magiem,
a obłok szamotaniny nad nim, w tej samej kolejności warstw co wyżej. Jego arkusze — stanie, bieg, gryzienie
i śmierć — to klatki 64 × 32 z paczki LPC Wolf, przeniesione bez zmiany pikseli, z łapami w dolnym rzędzie
każdej klatki, więc bieg, gryzienie i śmierć nie podskakują przy zmianie animacji; patrzą w lewo,
a po lewej stronie maga i przy odbiegnięciu za prawy brzeg odbija je CSS, jak maga. Niedźwiedź z mapy
Las — matecznik stoi w scenie tak samo, w tym samym miejscu i w tej samej kolejności warstw co wilk, bo scena
bierze arkusze i położenie stworzenia z jego identyfikatora w danych, ale ma własne arkusze, klatki
64 × 64, a jego łapy nie stoją w dolnym rzędzie klatki, tylko kilka rzędów wyżej. Scena obniża więc jego
klatkę o `SCENE_FIGHT.sink`, liczbę rzędów z danych sceny, różną dla każdego stworzenia (wilk 0, niedźwiedź 4, lis 16),
tak że łapy niedźwiedzia i lisa stoją na linii gruntu, jak wilka; bez tego unosiłyby się nad nią. Lis z tej samej paczki co niedźwiedź
stoi w scenie tak samo, z klatkami 64 × 64 i łapami nad dołem klatki, o tyle rzędów, ile daje mu `SCENE_FIGHT.sink`, ale paczka daje mu same rzędy chodu, bez ataku i bez
śmierci: jego bieg i stanie to klatki chodu bez zmiany pikseli, gryzienie to dwie z nich na przemian, a śmierć to jego klatki chodu, dwie
ostatnie odwrócone do góry nogami, więc pada na grzbiet; żaden piksel nie jest dorysowany (README.md podaje to przy każdym pliku). Kłąb szamotaniny to ten
sam plik kurzu co chybienie, osiem klatek w pętli w takcie klatek sceny, między wilkiem a magiem; jest mały,
nie zakrywa żadnego z nich i nie błyska. Plik wilka i miejsce kłębu stoją w danych sceny, a czasy w regułach
sceny w `src/browser/run-screen.css`; kod widoku nie nazywa żadnego pliku stworzenia.

Bieg wilka z prawego brzegu kadru na jego miejsce to efekt zwykłego zdarzenia (D-317): trwa 300 ms przy
każdym tempie, pięć klatek biegu raz, i scena zaczyna go w odczycie, którego zdarzenia niosą napaść, tylko
tam, gdzie scena idzie; po wczytaniu, po powrocie na ekran i przy zatrzymaniu, także przy zatrzymaniu na
odkryciu przy pierwszej napaści (D-322), wilk stoi od razu obok maga, a szamotanina rusza po „Wznów”.
Szamotanina trwa tyle co starcie i efektem nie jest. Wynik starcia to efekt zwykłego zdarzenia w odczycie,
który niesie koniec starcia: pokonany wilk pada w czterech klatkach śmierci i leży, aż efekt się skończy,
a potem go nie ma; wilk, który odchodzi, odbiega w pięciu klatkach biegu za prawy brzeg kadru; po śmierci
maga w walce wilk stoi nieruchomo obok niego w klatce stania, a po rozwiązaniu mapy w trakcie starcia stoi
nieruchomo tam, gdzie stał. Zaległy efekt przepada i wilka po prostu nie ma; tak samo bieg wilka i wynik
starcia, których animację przeglądarka anuluje, bo scena zniknęła (wyjście z ekranu przejścia albo okno
końca przejścia, D-370), kończą się z anulowaną animacją i gdy scena wraca, nie grają od początku. Bieg wilka, szamotanina i jej
wynik nie rozjaśniają ani nie przyciemniają całego obszaru sceny (D-317, D-42): zmienia się najwyżej klatka
wilka i kłąb kurzu, część kadru dużo mniejsza od progu błysku.

W pauzie gracza cały ruch sceny, także ogień, mag, wilk, kłąb szamotaniny, lot ikony, kurz i powrót odcienia, stoi (D-322);
przy odkryciu, śmierci i ukończeniu stoi cały ruch poza efektem tej chwili (niżej). Pod systemowym ustawieniem ograniczenia ruchu
klatki nie chodzą, mag staje na miejscu od razu, a pasek skacze przy odczytach
(D-317, D-319, D-320); mag, który zbiera, stoi w jednej klatce schylenia, a ikona i kurz
pojawiają się nieruchomo na swoim miejscu, ikona tam, gdzie ląduje, najwyżej na 300 ms, i znikają
(D-317); wilk staje od razu obok maga w pierwszej klatce gryzienia, kłąb stoi w pierwszej klatce,
a wynik starcia to nieruchomy obraz na miejscu wilka, najwyżej na 300 ms: leżący wilk albo wilk w pierwszej
klatce biegu.

Trzy chwile, gdy czas stoi — odkrycie, śmierć i rozwiązanie mapy — mają w scenie każda swój efekt (D-322).
Efekt gra raz, w odczycie, który niesie tę chwilę, i nie ma limitu 300 ms zwykłego efektu; potem scena
stoi na jego ostatnim obrazie, aż chwila się skończy („Wznów”, „Restart” albo „Zakończ”), a „Wznów” w trakcie
efektu odkrycia ucina go. Ruszają się tylko elementy efektu; ogień i mag stoją jak przy każdym
zatrzymaniu, więc reguła zatrzymania wyłącza z wstrzymania animacji tylko elementy oznaczone jako część
efektu. Ostatni obraz to styl elementu bez animacji, a efekt jest animacją dodawaną do elementu, póki
na scenie stoi `data-moment-playing`: dlatego scena narysowana ponownie na tej samej chwili — po powrocie
na ekran, po odświeżeniu strony, po wczytaniu zapisu — i scena pod systemowym ustawieniem ograniczenia
ruchu pokazują od razu ostatni obraz, bez ruchu. Odczyt tego, że chwila właśnie nastała, bierze się ze
zdarzeń wywołania symulacji (D-04), nie ze stanu gry; ostatnia animacja efektu mówi scenie, że efekt
się skończył, a scena schowana w czasie efektu, której przeglądarka animacje anuluje, stoi na ostatnim
obrazie; anulowanie mówi scenie o końcu tak samo jak ostatnia animacja, jak przy efekcie zwykłego
zdarzenia i powrocie odcienia wyżej. Okno końca przejścia czeka na koniec efektu śmierci albo rozwiązania i otwiera się od razu
tam, gdzie scena pokazuje ostatni obraz od razu (D-311). Żaden efekt nie rozjaśnia ani nie przyciemnia
na chwilę całego obszaru sceny (D-317, D-42): efekty są małe albo, jak chłodna warstwa, mieszają się
trybem `color`, który zostawia jasność obrazu.

- Odkrycie: scena zostaje kolorowa, a ikona każdej odkrytej rzeczy, która ma ikonę w danych gry
  (czynności, zasoby, ognisko i stworzenia), wychodzi z lasu na plakietce na tle `panel` z ramką w
  `discovery` o grubości `--bar-width`, jak plakietka nad głową maga (D-320, D-39), i stoi w rzędzie
  nad polaną do „Wznów”; przy pierwszej napaści jest wśród nich głowa wilka, obok wilka, który stoi
  już przy magu. Ta sama ikona stoi raz, a rzecz bez ikony — warunek i drzewo umiejętności — jest
  nazwana tylko przez pas nad programem (D-122). Plakietki leżą nad odcieniem światła, więc ramka
  ma kolor roli. Miejsca wyjścia i ułożenie stoją w danych sceny, jako piksele obrazu sceny, a czasy
  w regułach sceny w `src/browser/run-screen.css`.
- Śmierć: mag upada w sześciu klatkach arkusza śmierci z danych sceny i leży na ostatniej, szary jak
  dotąd; upada w stronę środka kadru, więc leży w obrazie, a nie za jego brzegiem ani pod szronem.
  Po śmierci z zimna nad całą sceną leży chłodna, niebieska warstwa, nad odcieniem światła i pod
  szronem, jako stan sceny do „Restart” albo „Zakończ”; wchodzi razem z upadkiem i odróżnia się od
  chłodnego szarozielonego odcienia przy passie 0. Po śmierci z głodu i w walce warstwy nie ma.
- Rozwiązanie: mag stoi w kolorze, a nad polaną, w części kadru, unoszą się raz drobinki światła —
  kwadraty jednego piksela sceny na jej siatce, rosnące o całe piksele — i gasną; leżą nad odcieniem
  światła, żeby jego złoto nie zmieniało ich koloru, i odróżniają się od śniegu, nad którym się
  unoszą (D-271). Ostatni obraz nie ma drobinek: to scena w pełnym złocie odcienia.
- Przy śmierci albo rozwiązaniu w minucie gry odkrycia scena pokazuje tylko efekt końca, bez plakietek
  odkrycia; odkrycie nazywa okno końca przejścia.

Kolory chłodnej warstwy i drobinek są wartościami, których żadne źródło nie ustala; cykl je zaproponował,
a Mariusz wybrał je przy prośbie o scalenie, przyjmując propozycję (reguła Every value with its source).

Szarości mają wartości z kodu, nie z tokenu. Pauza szarzy całą scenę filtrem
`grayscale(1) brightness(0.5)` (D-322). Martwy mag i wygasłe ognisko mają jedną
wspólną szarość, `grayscale(1) brightness(0.55)` (D-316, D-322); obie wartości
stoją w regułach sceny w `src/browser/run-screen.css`, a źródła w ich komentarzach. Przy
zatrzymaniu na odkryciu scena zostaje kolorowa, a po ukończeniu mag stoi
w kolorze; po śmierci mag jest szary (D-322). Wygasłe ognisko to ten sam obrazek
bez koloru i bez ruchu, a stoi tylko wtedy, gdy stoi na kafelku postaci (D-316).
Lista wartości tego przewodnika ich nie nazywa (zob. „No value in place of a
design token”).

### The body row of a map run

- **Decision:** D-337 · D-450 · D-311 · D-178 · D-39 · D-40 · D-42 · D-44 · D-04 · D-396 · D-407 · D-317 · D-322 · D-57 · D-58 · D-125 · D-387 · D-455 · D-467 · D-471
- **Invariant:** none
- **Good:** Komórka sytości poniżej progu: „Sytość” po lewej i „14 %” po prawej w `danger`, pod nimi pasek w `satiety-fill` na torze w `highlight`, pulsujący w swoim kolorze, a pod paskiem „głoduje” w `danger`; komórka temperatury ze skalą w trzech strefach, z kreską o jasnym środku w `text-strong` i ciemnych bokach w `scale-marker` i z ramką w `warming-frame` przy ognisku; po kliknięciu „Sytość” jej objaśnienie stoi tuż pod czterema komórkami, nad plecakiem, a drugie kliknięcie je zamyka; komórka zdrowia z ramką w `control-border`, jak komórka sytości, po której kliknięciu w tym samym miejscu stoi, co obniża zdrowie i jak szybko, i jak szybko tej postaci wraca; „−21 · wilk” w komórce zdrowia, pod jej paskiem, po starciu z wilkiem przy tempie 4×; pod wierszem plecaka wiersz „Wyposażenie: tłuk w ręku (Tłuk — 16/22 ciosów, 14 obrażeń), 2 × opatrunek pod ręką”, tym samym tekstem i bez paska, przy toporku w kieszeni „Wyposażenie: patyk w ręku (Patyk — 8/8 ciosów), toporek pod ręką (Toporek — 24/30 użyć), 2 × opatrunek pod ręką”, przy dwóch tłukach w plecaku wiersz plecaka z „tłuk 2”; przy obszarze strony 360 px cztery komórki w dwóch rzędach po dwie, bez przewijania w bok, a wiersz wyposażenia z tłukiem w ręku łamiący się między słowami na dwie linie w ramce świata.
- **Bad:** Wypełnienie paska sytości zmieniające kolor na `danger` przy alarmie; pasek pod plecakiem; skala temperatury bez strefy przegrzania albo ze strefami, które się stykają bez przerwy; kreska cała ciemna, której w środku strefy nie odróżnić od przerwy; pulsująca albo przesuwająca się ramka komórki temperatury; pulsowanie, które staje w pauzie gracza; cios znaleziony porównaniem zdrowia z poprzednim odczytem; dwa objaśnienia otwarte naraz albo objaśnienie pod plecakiem; komórka zdrowia z przezroczystą ramką, która niczego nie otwiera; objaśnienie zdrowia z tempem powrotu z samych danych u postaci z „Szybkim gojeniem”; tło `highlight` pod kursorem na przycisku komórki; „Energia natury 0” w `danger`; wiersz wyposażenia nad wierszem plecaka, z paskiem albo z kieszeniami przed ręką; wiersz wyposażenia bez ciosów broni z ręki albo z ciosami broni z kieszeni lub z plecaka; toporek w kieszeni bez swoich użyć albo z minutami skrócenia w wierszu wyposażenia; dwa toporki z kieszeni liczone razem jako „2 × toporek pod ręką”; wiersz wyposażenia z tłukiem w ręku bez jego obrażeń albo z ciosami i obrażeniami z danych rodzaju zamiast z egzemplarza w ręku; wiersz plecaka, który wymienia dwa tłuki osobno; wiersz wyposażenia, który wychodzi poza ramkę świata przy 360 px; czas, odstęp albo kolor wiersza ciała wpisany w jego arkusz zamiast tokenu.

Wiersz ciała stoi w obszarze świata ekranu przejścia, pod „Teraz” i „Potem” (D-311): cztery
wartości ciała — temperatura, sytość, zdrowie i energia natury — każda w komórce, a pod nimi wiersz
plecaka, który jest samym tekstem i nie ma paska, a pod wierszem plecaka wiersz wyposażenia (D-311):
tym samym tekstem co wiersz plecaka, w tej samej roli i wielkości, bez paska, z ręką przed kieszeniami
— „Wyposażenie: patyk w ręku (Patyk — 8/8 ciosów), 2 × opatrunek pod ręką”, „Wyposażenie: 2 × opatrunek
pod ręką”, „Wyposażenie: tłuk w ręku (Tłuk — 16/22 ciosów, 14 obrażeń)”, „Wyposażenie: toporek pod ręką
(Toporek — 24/30 użyć), 2 × opatrunek pod ręką” i, gdy postać nic nie trzyma,
„Wyposażenie: nic”. Wyposażenie nie wchodzi do wiersza plecaka (D-455), a wiersz plecaka liczy
egzemplarze po rodzaju, jak inne przedmioty, więc dwa tłuki to „tłuk 2”, nie dwa wiersze ani dwa
zapisy z liczbami (D-311). Zaraz po sztuce ręki głównej,
gdy jest bronią, stoją w nawiasie jej słowa, te same co na ekranie Postać (D-467): dla broni
liczonej w sztukach „{Przedmiot} — {n}/{limit} ciosów”, czytane z liczb przejścia, czyli z ciosów,
które postać w tym przejściu straciła tym rodzajem broni, i z ciosów broni z danych;
dla egzemplarza „{Przedmiot} — {n}/{limit} ciosów, {d} obrażeń”, czytane z egzemplarza, który
stoi w ręce postaci w tym przejściu — z jego własnych ciosów, jego zużycia i jego obrażeń, jedną
liczbą — nie z danych rodzaju ani z liczników postaci (D-471). Wiersz wyposażenia łamie się między
słowami, więc przy obszarze strony 360 px stoi w kilku liniach w ramce świata, z samym tłukiem
w ręku w dwóch, i niczego nie przewija w bok (D-396); kieszenie liczby ciosów nie
mają, a ręka z rzeczą, która nie jest bronią, albo pusta — też. Z rzeczy w kieszeniach zużycie
ma toporek: każdy stoi osobno, w kolejności kieszeni, jako „{rzecz} pod ręką ({Przedmiot} —
{n}/{limit} użyć)”, czytane z egzemplarza w tej kieszeni, bez minut skrócenia, a przedmiot liczony
w sztukach stoi raz, z liczbą sztuk, tam, gdzie trzyma go pierwsza kieszeń (D-467). Komponent wiersza ciała z wierszem plecaka to
`src/browser/view/body-row-cells.tsx`, a wiersz wyposażenia rysuje `src/browser/view/world-area.tsx`
zaraz po nim, ze słowami z `src/browser/view/gear-lines.ts`;
liczby, skale, dopiski i słowa objaśnień składa `src/browser/view/body-row.ts`, znacznik ciosu
`src/browser/view/body-blow.ts`, wspólny wygląd komórki stoi w `src/browser/styles.css` (strona
wszystkich stanów czyta tylko ten arkusz, reguła A stylesheet of its own for each screen and each
shared part), a reguły wiersza i jego ruchu w `src/browser/run-screen.css`. Wiersz rysuje z odczytu
stanu gry i z danych gry, a cios ze zdarzeń wywołania symulacji (D-04); pokazuje wartości od minuty
zero, cokolwiek gracz odkrył, a na ekranie po końcu przejścia stan zatrzymanej minuty (D-125,
D-337). Role pasków, stref, kreski i ramki stoją w tabeli Roles i w pliku tokenów, a wiersz czyta je
przez `var(--…)`; nowe znaczenie roli to zmiana decyzji (reguła Each role in its meaning).

Komórka (D-337, D-178, D-57):

- u góry nazwa wartości po lewej w `text-label` i jej liczba po prawej w `text`, w jednej linii,
  pod nimi pasek albo skala, pod nimi dopisek w `text-secondary`, mniejszy od wartości, tam, gdzie
  D-337 go daje, czyli pod temperaturą i pod sytością; zdrowie i energia natury dopisku nie mają.
  D-40 nie nazywa ról spoczynku nazwy i liczby, więc ta reguła je nazywa; liczba zachowuje swoją
  jednostkę, temperatura stoi w dziesiątych z przecinkiem, a pozostałe w całych liczbach. Zasady
  tych słów — „marznie”, „głoduje”, „przy ogniu”, „nie stygnie”, „otulina {n} min” i, z „Drugą
  skórą”, „otulina, {n} ciosów”, minuty — stoją w D-337 i w `src/browser/view/body-row.ts`. Pod
  temperaturą stoi pierwsza z tych notek, która zachodzi, w kolejności „marznie”, „przy ogniu”,
  „nie stygnie”, notka Otuliny, „bez ognia {n} min”: notka Otuliny stoi więc w miejscu „bez
  ognia {n} min”, a nie między „marznie” a „przy ogniu”;
- cztery komórki, temperatury, sytości, zdrowia i energii natury, są przyciskami zbudowanymi
  z rodzaju `value-cell` wspólnego przycisku (D-44, D-337): nazwa, liczba, pasek i dopisek stoją
  w nim jako jego części, a ekran daje im tylko to, co jego własne — kolor wypełnienia, skalę,
  alarm i ramkę komórki temperatury — jako klasy, których wspólna kontrolka nie zna i którym nie
  nadaje wyglądu. Komórka zdrowia ma ramkę w `control-border`, jak komórki sytości i energii
  natury;
- cztery komórki stoją w dwóch parach, temperatura z sytością i zdrowie z energią natury. Komórka
  nie jest węższa niż jej części ułożone każda w jednej linii, z całą nazwą i liczbą obok siebie, więc
  żaden napis nie wychodzi poza jej ramkę, a para nie jest węższa niż jej dwie komórki. Gdzie obie
  pary nie mieszczą się obok siebie, druga schodzi pod pierwszą i wiersz stoi jako dwa rzędy po
  dwie komórki, a gdzie mieszczą się, cztery dzielą wiersz po równo. Żaden próg szerokości o tym nie
  decyduje, więc reguła stoi w arkuszu bez bloku `@media (width < 1280px)`, a cel dotyku
  czterech przycisków trzyma ten blok, który ma każdy `.button` w `src/browser/styles.css` (reguła
  Everything is done by touch, and every control holds the touch target, D-396).

Paski i skala (D-337, D-39, D-40, D-42):

- pasek ma grubość podwojonego `--bar-width`, na torze
  w `highlight`, bo w takim kolorze stoi tor paska wymagania mapy w nagłówku; długość wypełnienia
  to udział wartości w jej zakresie z danych gry — sytości od 0 do jej wartości startowej, zdrowia
  od 0 do zdrowia startowego, energii natury od 0 do jej maksimum — a długość toru jest wymiarem
  układu, którego D-43 nie liczy. Wypełnienie ma kolor wartości: zdrowie `positive`, sytość
  `satiety-fill`, energia natury `text-strong`, choć wypełnienie nie jest tekstem; kolor wypełnienia
  nigdy nie przechodzi w kolor alarmu;
- temperatura stoi na skali liniowej zamiast paska, o tej samej wysokości co pasek, a jej liczby —
  końce skali, początek strefy przegrzania i udziały stref — stoją w `src/browser/view/body-row.ts`
  (`temperatureZones`). Torem skali są trzy strefy, od zimnej: `chill-zone`, `safe-zone`
  i `danger`, każda tak szeroka, jaki jest jej udział w skali, rozdzielone przerwą o szerokości
  `--frame-width`, przez którą widać `panel`, tak że strefa styka się tylko z tłem i z kreską.
  Granica stref wychłodzenia i bezpiecznej to próg wychłodzenia z danych gry, więc kreska stoi
  w strefie wychłodzenia dokładnie wtedy, gdy temperatura jest w alarmie; strefa przegrzania jest
  liczbą rysunku, bo gra przegrzania nie ma. Kreska temperatury teraz ma wysokość skali, nie
  wychodzi poza skalę, a poniżej lewego końca skali stoi przy nim. Ma jasny środek w `text-strong`
  o szerokości `--bar-width` i po obu jego stronach ciemny bok w `scale-marker` o szerokości
  `--frame-width`. Przerwy między strefami pokazują ciemny `panel`, więc kreska cała ciemna
  wyglądałaby w środku strefy jak jeszcze jedna przerwa; jasny środek odróżnia ją od przerwy w
  środku strefy i przy jej brzegu, a stref dotykają tylko ciemne boki;
- długość wypełnienia i miejsce kreski zmieniają się płynnie, w czasie, który stoi w regule
  w `src/browser/run-screen.css`, a przy pierwszym rysowaniu wiersza i pod systemowym ustawieniem
  ograniczenia ruchu stają od razu.

Alarm (D-337, D-39, D-42):

- poniżej progu — temperatura poniżej progu wychłodzenia i sytość poniżej progu głodu, oba
  z danych gry, oraz zdrowie poniżej progu, który jest liczbą wyglądu i którego gra nie zna —
  liczba wartości stoi w `danger`, a pod temperaturą i pod sytością także „marznie” albo
  „głoduje” w `danger`. Energia natury nie alarmuje, na żadnym poziomie, zerem też. Ekran znaczy
  komórkę w alarmie klasami `alarm` i `note-danger`;
- wypełnienie paska w alarmie pulsuje w swoim kolorze, a na skali temperatury kreska razem ze
  strefą, w której stoi (`holds-marker`): krycie schodzi do `--alarm-pulse-dim-opacity` i wraca do
  pełnego, płynnie i bez końca, w czasie z reguły w `src/browser/run-screen.css`. Przygaszona faza
  jest wyjątkiem od progu 3:1, który reguła Contrast of every pair trzyma dla pełnego koloru;
  alarm niosą przez cały czas liczba i dopisek. Pod systemowym ustawieniem ograniczenia ruchu nic
  nie pulsuje. Pulsowanie trwa, gdy czas gry stoi — w pauzie gracza, w chwili odkrycia, śmierci
  i rozwiązania mapy i na ekranie po końcu przejścia — choć ruch sceny wtedy stoi (D-322); ocenia
  je kryterium błysków, jedno z czterech, które interfejs przyjmuje (D-42).

Ramka komórki temperatury (D-337, D-39):

- ramka przycisku komórki temperatury mówi, co działa na postać: w `warming-frame`, dopóki na polu
  postaci coś się pali albo trwa Otulina, także gdy temperatura stoi już na swoim maksimum, także
  gdy postać jest wychłodzona i także na mapie, która ciała nie chłodzi, a z „Drugą skórą” tak długo,
  jak Otulinie zostały ciosy; w `chill-zone`, dopóki nic postaci nie grzeje, nie trwa Otulina,
  a mapa jest od jej ciała zimniejsza, jak liczy to krok ciała; zwykła
  w `control-border` tam, gdzie nic nie grzeje, nie trwa Otulina i mapa nie chłodzi. Klasy
  `frame-warming` i `frame-cooling` znaczą ją w komórce. Ma grubość ramki przycisku, nie pulsuje
  i nie rusza się, zmienia się tylko wtedy, gdy zmienia się to, co działa na postać — przy Otulinie
  wtedy, gdy się zaczyna i gdy się kończy albo pęka, w żadnej innej jej chwili — więc ograniczenie
  ruchu jej nie dotyczy. Od obwódki
  fokusu, którą rysuje wyłącznie reguła Visible focus, odróżnia ją to, że obwódka jest grubsza
  i odsunięta od komórki. Nie jest ramką przy tekście w rozumieniu reguły A line at a text takes the colour of
  that text: nie bierze koloru tekstu w komórce. Na ekranie po końcu przejścia mówi o stanie
  zatrzymanej minuty, jak dopiski.

Objaśnienie po kliknięciu (D-450, D-407, D-04):

- kliknięcie komórki temperatury, sytości, zdrowia albo energii natury otwiera tuż pod czterema
  komórkami, nad plecakiem, akapit z objaśnieniem jej wartości, w `text-secondary` w rozmiarze
  szczegółu, jak dopiski; drugie kliknięcie tej komórki go zamyka, a kliknięcie innej przełącza na
  jej objaśnienie, więc otwarte jest najwyżej jedno. Akapit jest linią przepływu, więc plecak i to,
  co pod nim, schodzą o jego wysokość. Słowa — próg, to, co dzieje się poniżej niego, i tempo
  zmiany, a dla zdrowia to, co je obniża i jak szybko, i jak szybko wraca — składa
  `bodyExplanation` w `src/browser/view/body-row.ts` z liczb danych gry, dla temperatury także
  z odzieży, którą postać ma na sobie, a dla zdrowia tempo powrotu także z umiejętności postaci
  przejścia (D-450, D-387);
- objaśnienie zdrowia mówi, że obie straty, z zimna i z głodu, się sumują, a straty i powrót
  działają poza walką; nie nazywa progu, od którego liczba zdrowia stoi w `danger`, ani siły ciosów
  (D-450, D-387);
- tempo zmiany w objaśnieniu temperatury to spadek temperatury postaci w tym, co nosi (D-450,
  D-58): chłód mapy pomniejszony o izolację noszonych sztuk odzieży, najwyżej o pułap z danych
  ciała. Gdy postać ma na sobie choć jedną sztukę odzieży, zdanie brzmi „temperatura spada tu
  o {y} °C na minutę w tym, co postać ma na sobie”, a bez odzieży, także z samą tarczą,
  „temperatura spada tu o {y} °C na minutę”; na mapie, która ciała nie chłodzi, stoi w obu
  przypadkach „ciało tu nie stygnie”. Otwarte objaśnienie idzie za wyposażeniem przejścia, więc
  sztuka, która pęka, przestaje się w nim liczyć;
- które objaśnienie stoi otwarte, jest stanem komponentu wiersza i nie wchodzi do stanu gry ani do
  zapisu; przycisk mówi o tym przez `aria-expanded`.

Znacznik ciosu (D-450, D-04, D-317):

- cios stworzenia wstrząsa komórką zdrowia i pokazuje gasnący napis „−{n} · {stworzenie}”, w
  `danger`, w samej komórce zdrowia, w jej prawym dolnym rogu, pod paskiem, gdzie komórka ma miejsce:
  w rzędzie czterech komórek bierze wysokość komórek z dopiskiem, a w układzie telefonu — celu
  dotyku, który trzymają przyciski komórek. Napis stoi w tym miejscu nieruchomo i tylko gaśnie,
  płynnie, wolno na początku, więc da się go przeczytać przez większość jego czasu, a pasek i jego koniec zostają
  odsłonięte. Nie unosi się, jak napis starego Loopa: pod paskiem komórka ma miejsca tyle, ile
  zajmuje napis, więc unoszący się napis wszedłby na pasek i zasłonił jego koniec, a nad komórką
  stanąłby na wierszu „Potem” albo na ramce komórki obok. Napis nie przekracza ramki komórki, więc
  nie stoi na ramce innej komórki (D-396). Cios
  czyta wiersz ze zdarzeń wywołania symulacji, nigdy z porównania zdrowia z poprzednim odczytem, więc
  nie pokazuje go ani pierwsze rysowanie ekranu, ani przeładowanie, ani wczytanie zapisu. Jedno
  starcie daje jeden znacznik z sumą ciosów stworzenia, gdy ta suma to co najmniej 2, także gdy cios
  zabija, zanim otworzy się okno końca przejścia, a nowy cios zastępuje znacznik poprzedniego
  (`src/browser/view/body-blow.ts`);
- znacznik pokazuje się przy tempie 1×, 2× i 4×, a przy 8× i 16× nie, tak jak scena nie pokazuje
  wtedy napisów swoich efektów (D-317), i cios z szybkiego tempa przepada, nie czeka na zwolnienie.
  Pod ustawieniem ograniczenia ruchu komórka nie drga, a napis stoi w pełnym kolorze i znika na
  końcu swojego czasu, od razu. Gdy czas
  gry stoi, drganie i napis stoją tam, gdzie doszły, i ruszają dalej, gdy czas rusza; znacznik,
  który przychodzi, gdy czas stoi, stoi w pierwszej klatce. Ruch ocenia kryterium błysków (D-42).

Ruch wiersza:

- ruch daje sam CSS, w regułach wiersza w `src/browser/run-screen.css`, a TypeScript tylko znaczy
  wiersz i komórkę: `data-standing` niesie to, jak stoi czas gry, czytane z tego samego odczytu co
  ruch sceny (`src/browser/view/scene-picture.ts`), `data-blow` niesie parzystość numeru ciosu, która zaczyna drganie od nowa przy nowym ciosie, a klasy
  `alarm` i `holds-marker` niosą alarm. Wiersz nie czyta ustawienia ograniczenia ruchu w TypeScripcie
  — D-04 pozwala to widokowi tylko dla sceny — ale w regule `@media (prefers-reduced-motion: …)`;
  reguły ruchu sceny stoją pod `.scene`, więc żadna nie sięga wiersza;
- czasy ruchu wiersza — płynnej zmiany długości, pulsu, drgania i gaśnięcia napisu — stoją
  w regułach w `src/browser/run-screen.css`, a źródła w komentarzach przy nich; krycie
  przygaszonej fazy i odstępy ruchu są tokenami. Ten przewodnik nie wymienia ich w liście wartości
  i D-43 ich nie liczy, jak czasów ruchu sceny; czy staną się tokenami, ten przewodnik nie rozstrzyga.

Przycisk komórki w stanach wspólnych kontrolek stoi w regule States of shared controls, na liście
kontrolek odstępujących, z powodem, a jego próbki — w stanach wspólnej kontrolki, raz z paskiem, raz ze
skalą — na stronie wszystkich stanów (D-45). Układ telefonu przy
obszarze strony 360 px sprawdza pomiar ze skilla `.claude/skills/loop2-play/SKILL.md` na wierszu
z objaśnieniem otwartym i ze znacznikiem ciosu pokazanym (reguły Nothing scrolls to the side in the
phone layout, and no text crosses its frame i A change is checked in both layouts). Przegląd zmiany
wiersza czyta każdy jego kolor wobec tej reguły i tabeli Roles, a każdy ruch wobec kryterium błysków.

### The picture band of Siedziba

- **Decision:** D-389 · D-502 · D-272 · D-271 · D-314 · D-315 · D-316 · D-317 · D-321 · D-349 · D-286 · D-280 · D-42 · D-43 · D-396
- **Invariant:** none
- **Good:** Siedziba od góry: pas obozu między wierszem ostrzeżeń a tytułem, z ogniskiem pośrodku, skrzynką i postaciami, które są w obozie, obok niego; pod pasem tytuł „Siedziba” w rozmiarze tytułu ekranu w `text-strong`, bez belki, a pod nim jedno zdanie w `text-secondary`; w układzie telefonu polana przycięta po bokach wokół ogniska; pod ograniczeniem ruchu klatki stoją.
- **Bad:** Tekst, przycisk albo reakcja na kliknięcie na obozie; obóz zmniejszony w układzie telefonu; postać przejścia ręcznego albo pętli zarobkowej przy ognisku; postać ucięta w połowie brzegiem pasa; ognisko obozu wygaszone razem z ogniskiem ze stanu gry; błysk całego pasa; tytuł „Siedziba” nad pasem albo z dwoma zdaniami pod nim.

Rysuj obóz jako obraz u góry ekranu Siedziba: pas na całą szerokość treści, w wysokości swojego obrazka w
dwukrotności pikseli, pod wierszem ostrzeżeń pod paskiem menu i nad tytułem „Siedziba”, nad zakładkami
i kartami ekranu, nie w żadnej z nich; zdanie strony stoi nad pasem (D-286). Tłem jest polana z obrazków paczki w pełnym świetle,
bez odcienia. Na niej stoją ognisko, które zawsze płonie i nie zależy od ogniska ze stanu gry, skrzynka jako
jeden nieruchomy obrazek i postacie w pozie bezczynności: tylko te, które są w obozie, w kolejności
założenia, tyle całych, ile mieści pas. W układzie telefonu (D-396), gdzie okno jest węższe od obrazka,
przycinaj polanę po bokach wokół ogniska i nie zmniejszaj jej; zakładka „Drużyna” pod pasem wymienia wszystkie postacie. Poruszaj ogień i postacie z CSS, w
stałym takcie klatek sceny, bez pętli rysowania, a pod ograniczeniem ruchu zostaw klatki w miejscu. Nie daj
obozowi tekstu, kontrolki ani reakcji na kliknięcie, ukryj go przed czytnikami ekranu i nie rób w nim błysku;
do postaci prowadzą karty w zakładce „Drużyna” (D-280). Nazwy plików i liczby bierz z danych gry, a rozmiary wpisuj
w style z TypeScriptu. Obóz nie wnosi nowej roli, wartości tokenu ani znaczenia roli.

Pod pasem stoi tytuł ekranu „Siedziba” w rozmiarze tytułu ekranu (reguła Section headings, group headings
and cards) i w `text-strong`, a pod nim jedno zdanie w `text-secondary`, które mówi, czym jest miejsce: „Tu
wraca drużyna: postacie wyruszają stąd na wyprawy, a to, co przyniosą, trafia do skrzynki.” (D-502). Dalej
od góry stoją wiersz raportu z nieobecności, dopóki raport stoi, zakładki „Drużyna” i „Skrzynka”, treść
wybranej zakładki i odnośnik „Autorzy grafiki” jako ostatnia rzecz ekranu; opisują je reguły The section
„Drużyna” of Siedziba i The section „Skrzynka” of Siedziba.

### The section „Drużyna” of Siedziba

- **Decision:** D-502 · D-282 · D-276 · D-54 · D-51 · D-52 · D-218 · D-217 · D-244 · D-245 · D-246 · D-280 · D-330 · D-274 · D-446 · D-447 · D-287 · D-39 · D-40 · D-42 · D-43 · D-44 · D-275 · D-279 · D-396 · D-499
- **Invariant:** none
- **Good:** Pod tytułem i zdaniem Siedziby dwie zakładki, „Drużyna” z „2 postacie” pod nazwą w `text-label` i „Skrzynka” z „12 / 60”, wybrana „Drużyna” z linią w `accent`; w karcie zakładki, bez nagłówka sekcji, po prawej plakietka „♥ Wskrzeszenia 3 z 3 ⓘ” w `text` na `highlight` w ramce w `control-border`, a pod nią siatka kart w kolumnach od 260 do 320 px: karta bez własnego tła, w ramce w `control-border`, z obrazkiem postaci w polu 56 px obok imienia „Ala” w `text-strong`, pod imieniem „Mag żywiołów” w `text-secondary`, pod tym „● W obozie” z kropką w `text-secondary` i na dole z przyciskiem głównym „Wybierz mapę →” wypełnionym `accent`; karta postaci w pętli w zielonej ramce, z kropką „●” w `positive` przed wierszem pętli, z „Zatrzymaj” pod nim i bez „Wybierz mapę →”; siatkę kończy przerywane „+ nowa postać”; w układzie telefonu jedna karta w rzędzie, a przycisk z dołu karty na całą jej szerokość; po kliknięciu plakietki objaśnienie obok niej w ramce w `accent`, bez cienia i bez „✕”.
- **Bad:** Karta z własnym tłem albo z ramką w `divider`; imię jako jedyne pole kliknięcia karty; plakietka wskrzeszeń w każdej karcie albo wiersz wskrzeszenia w karcie; plakietka w `positive` albo w `danger` przy użyciach powyżej zera; „ⓘ” czytane przez czytnik ekranu jako część nazwy plakietki; plakietka, która pod kursorem zmienia tło albo ramkę; objaśnienie z „✕”, z cieniem albo zamykane tylko klawiszem Escape; objaśnienie, które zostaje otwarte po przejściu na „Skrzynkę”; „Wybierz mapę →” zwykłym przyciskiem albo na karcie postaci w przejściu ręcznym albo w pętli; „Podejrzyj wyprawę” w wyglądzie przycisku głównego; kropka „●” przy imieniu zamiast przed wierszem tego, co postać robi; nagłówek sekcji „Drużyna” w zakładce; raport z nieobecności w osobnej sekcji z tytułem; „Załóż” zawsze widoczne pod kartami; „+ nowa postać” z pełną ramką albo z podkreślonym napisem; zielona ramka w kolorze tekstu obok; karta, która pod kursorem rozjaśnia ramkę zamiast tła; imię ucięte wielokropkiem; fokus na stronie po „Zamknij” raportu.

Zakładka „Drużyna” Siedziby (D-282, D-502) stoi w karcie sekcji (reguła Section headings, group headings
and cards), pod tytułem ze zdaniem, pod wierszem raportu z nieobecności, kiedy ten stoi, i pod paskiem
zakładek; drugą zakładką jest „Skrzynka” (reguła The section „Skrzynka” of Siedziba). Karty postaci i ich
siatka mają swój wygląd w `src/browser/headquarters.css`.

- Wiersz raportu z nieobecności stoi nad zakładkami, dopóki raport stoi, jako jeden wiersz, który się
  zawija: zdanie liczące pętle w `danger`, gdy któraś stanęła, bo grozi wtedy utrata postaci i postępu,
  inaczej w `positive`, bo pętle chodzą (D-246, D-39); po nim „Skrzynka jest pełna.” w `warning`, gdy
  skrzynka jest pełna, i zwykły wspólny przycisk „Zamknij” (D-44). Po „Zamknij” raportu fokus stoi na
  wybranej zakładce, bo nagłówka sekcji, który go dostawał, w zakładce nie ma.
- Zakładki „Drużyna” i „Skrzynka” (D-276, D-502) stoją pod tym wierszem, w obu układach, jedna sekcja
  naraz; ich wygląd, pasek zakładek i licznik pod nazwą podaje reguła Main button, secondary action and
  tab. Pod nazwą „Drużyna” stoi liczba postaci drużyny odmieniona przez liczbę — „1 postać”, „2 postacie”,
  „5 postaci”, a przy pustej drużynie „0 postaci” — a pod nazwą „Skrzynka” licznik „{sztuki} / {pojemność}”,
  na przykład „12 / 60” (D-184); oba w `text-label` (D-276). W zakładce nie stoi nagłówek sekcji „Drużyna”
  ani „Skrzynka”: nagłówkiem sekcji, która stoi w zakładce, jest nazwa zakładki (D-287).
- Każde wejście na Siedzibę otwiera „Drużyna”. Wejściem jest zmiana adresu na Siedzibę — z innego ekranu,
  wstecz albo naprzód w przeglądarce, przez „← Siedziba”, przeładowanie strony — a nie przerysowanie ekranu
  ani kliknięcie pozycji „Siedziba” paska menu na samej Siedzibie, które adresu nie zmienia. Siedziba żyje
  przez całe życie strony, więc zakładkę „Drużyna” przywraca jej wejście, nie jej zbudowanie. Otwarte
  szczegóły przedmiotu i objaśnienie plakietki nie przechodzą na inną zakładkę ani na inny ekran: zmiana
  zakładki i wyjście z Siedziby je zamykają. Otwarte „+ nowa postać” z wpisanym imieniem trwa przy zmianie
  zakładki, przy przerysowaniu i po wyjściu z Siedziby.
- U góry zakładki, dopóki drużyna ma postać, stoi po prawej stronie karty plakietka „♥ Wskrzeszenia {u} z
  {c}” (D-217), jedna dla całej drużyny; karta postaci wiersza wskrzeszenia nie ma. Drużyna bez postaci
  plakietki nie ma i ma w jej miejscu „Drużyna nie ma jeszcze postaci.” w `text-secondary`, obok otwartego
  kafelka „+ nowa postać” (D-51).
- Plakietka jest wspólną kontrolką, rodzajem wspólnego przycisku „przycisk objaśnienia” (D-44): pigułką z
  tekstem o w pełni zaokrąglonych końcach, z odstępem treści 2 px u góry i u dołu i 10 px z boków i tekstem w
  rozmiarze drobnym; w układzie telefonu ma 48 px wysokości, jak każda kontrolka telefonu, którą makiety
  rysują niżej (reguła Main button, secondary action and tab). Stoi stale na tle `highlight`, w ramce w
  `control-border`, a pod kursorem tła i ramki nie zmienia (D-40); tekst jest w `danger` przy zerze użyć, a w
  `text` poza tym (D-217). Po tekście stoi znak „ⓘ”, który mówi, że plakietkę da się kliknąć, i który
  czytnik ekranu pomija: dopisek obok tekstu plakietki, nie jego część. Dopóki stoi jej objaśnienie, plakietka
  wygląda tak samo, a czytnikowi ekranu mówi o otwartym objaśnieniu `aria-expanded`; ramkę w `accent` D-499
  daje temu, czego szczegóły stoją otwarte obok jego listy albo nad nią, jak kaflowi skrzynki albo wierszowi listy, a
  plakietka nie stoi w liście.
  Plakietka jest wspólną częścią: stoi też w karcie nagłówka ekranu Postać (reguła The screen Postać), a jej
  kod to `src/browser/view/resurrection-plaque.tsx`.
- Kliknięcie albo dotknięcie plakietki otwiera obok niej, nad ekranem, objaśnienie z D-217, na `panel` w
  ramce w `accent` (D-40), bez cienia. Zamyka je drugie kliknięcie albo dotknięcie plakietki, kliknięcie poza
  nim i klawisz Escape, bez „✕”. Objaśnienie nie ma pod sobą warstwy, więc kliknięcie albo dotknięcie poza nim,
  w obu układach, zamyka je i działa tam, gdzie trafiło — kliknięcie w kartę postaci otwiera od razu ekran
  Postać. Stoi według reguły okienka szczegółów przedmiotu (reguła The section „Skrzynka” of Siedziba):
  „Objaśnienie plakietki stoi według tej samej reguły przy swojej plakietce.” Ma 300 px szerokości w obu
  układach, w układzie telefonu też jako blok przy plakietce, nie arkusz. Jego tekst stoi jednym akapitem w
  `text-secondary` w rozmiarze szczegółu, jak objaśnienie komórki wiersza ciała (reguła The body row of a map
  run), zdanie o śmierci w `danger` (D-217), a czas do następnego wskrzeszenia przepisuje się przy każdym
  odczycie zegara także wtedy, gdy objaśnienie stoi otwarte. Blok stoi we wspólnej części widoku bloku nad
  ekranem (reguła The section „Skrzynka” of Siedziba). Fokus zostaje przy otwarciu na plakietce.
  Objaśnienie plakietki zamknięte drugim kliknięciem plakietki albo klawiszem Escape daje fokus plakietce, a
  zamknięte kliknięciem poza nim zostawia fokus tam, gdzie kliknięcie padło, a na plakietce, gdy to miejsce
  fokusu nie przyjmuje.
- Karty stoją w siatce, w kolejności założenia postaci (D-54), a zamknięte „+ nowa postać” po nich: w układzie
  komputera w kolumnach od 260 do 320 px szerokości, tyle w rzędzie, ile się mieści, w układzie telefonu jedna
  karta w rzędzie (D-396). Odstęp między kartami jest ten sam co między kartami sekcji. Karty jednego rzędu
  mają wysokość najwyższej. Szerokość kolumny jest wymiarem układu, którego D-43 nie liczy.
- Karta postaci to prostokąt o promieniu 8 px, z odstępem treści od brzegu takim jak w karcie sekcji i z
  odstępem 8 px między jej rzędami. Nie ma własnego tła, więc prześwituje `panel` karty zakładki; ma ramkę w
  `control-border`, bo da się ją kliknąć, a pod kursorem stoi na tle `highlight`, z ramką bez zmiany (D-40,
  D-42). Makieta rysuje kartę na tle innym niż `panel` i z ramką w kolorze `divider`; od niej odchodzi się tu,
  bo ramkę w `control-border` wymaga znaczenie ramki w D-40, a kartę bez własnego tła wymaga próg kontrastu
  zielonej ramki w D-42. Dopóki postać jest na mapie, w pętli zarobkowej albo w przejściu ręcznym, ramka i
  kropka stoją w `positive`, a kropka postaci w obozie w `text-secondary` (D-39); ramka mówi o stanie
  postaci, nie bierze koloru tekstu obok (reguła A line at a text takes the colour of that text).
- W karcie, od góry (D-446, D-447, D-39, D-280): obrazek postaci w polu 56 × 56 px na tle `panel` z ramką w
  `divider` — pole zostaje na `panel` także pod kursorem karty — wycięty z klatki arkusza stania postaci, ta
  sama część klatki co w karcie nagłówka ekranu Postać, nieruchomy, w skali 1,3125; skala jest ułamkowa, jak na
  makiecie, bo obrazek się nie rusza i nie drga (D-446). Obrazek jest ukryty przed czytnikiem ekranu, bo kartę
  nazywa imię (D-280), jak ludzik (D-445) i pas obozu (D-389); jest wspólną częścią,
  `src/browser/view/character-portrait.tsx` z `src/browser/character-portrait.css`, bo ten sam obrazek stoi w
  karcie nagłówka.
  Obok niego, w odstępie 12 px, imię w `text-strong` w rozmiarze nazwy (`--font-size-heading`), łamane w karcie
  (reguła A name typed by the player breaks in its row), a pod nim „pokolenie {n} · ” od drugiego pokolenia
  (D-218) z nazwą archetypu w `text-secondary` w rozmiarze drobnym, bez znaczka archetypu, który stoi tylko w
  karcie nagłówka (D-446).
- Pod nimi wiersz tego, co postać robi, z kropką „●” przed nim, ten sam co w karcie nagłówka ekranu Postać, w
  `text` (D-447, D-39): „W obozie”, „Przejście: …” albo wiersz pętli z przyciskiem niszczącym „Zatrzymaj” pod
  nim (D-244, D-44), a po zatrzymaniu pętli pod „W obozie” wiersz „Pętla zatrzymana …” w `text-secondary`
  (D-245). Kropka należy do tego wiersza i stoi przed nim wszędzie, gdzie wiersz stoi; jest ukryta przed
  czytnikiem ekranu, bo stan nazywa sam wiersz. Po „Zatrzymaj” na karcie na Siedzibie fokus stoi na
  odnośniku tej karty.
- Wiersze raportu z nieobecności stoją w karcie swojej postaci, pod linią tego, co postać robi, pod cienką
  linią w `divider`, bo tu kończy się jedna część karty, a zaczyna następna (D-40), nad przyciskiem z dołu
  karty, bez imienia przed wierszem: pętla zatrzymana śmiercią w `danger`, pozostałe w `text`, z „Odbierz” w
  `positive` przy wierszu, w którym czeka wprawa (D-246, D-39).
- Na dole karty stoi przycisk, który pasuje do stanu postaci, przyciśnięty do dołu także w karcie niższej od
  sąsiadek w rzędzie. Przy postaci w obozie, także po zatrzymaniu pętli, jest nim przycisk główny „Wybierz
  mapę →” do `#/mapy` (D-447, D-330, D-274), w wysokości zwykłego przycisku, bo żaden przycisk główny poza
  kartą nagłówka ekranu Postać i kartą „Wyślij na wyprawę” nie dostaje większego rozmiaru (reguła Main
  button, secondary action and tab); to odnośnik w wyglądzie przycisku głównego, bo ma adres. Przy postaci
  przejścia ręcznego — idzie, czeka w pauzie albo się skończyło — jest nim zwykły przycisk „Podejrzyj
  wyprawę” do ekranu tego przejścia (D-447, D-280). Przy postaci w pętli zarobkowej karta nie ma przycisku z
  dołu. W układzie telefonu przycisk z dołu karty stoi na całą szerokość karty.
- Cała karta prowadzi do ekranu Postać tej postaci: imię jest jedynym odnośnikiem karty, a arkusz rozciąga
  jego pole kliknięcia na całą kartę, więc czytnik ekranu czyta odnośnik imieniem (D-280); „Wybierz mapę →”,
  „Podejrzyj wyprawę”, „Zatrzymaj” i „Odbierz” stoją nad tym polem jako osobne kontrolki i ekranu Postać nie
  otwierają. Obwódkę fokusu rysuje reguła Visible focus na imieniu, nie na karcie. W układzie telefonu imię
  trzyma własne pole dotyku `--touch-target-min`, a na urządzeniu, które nie najeżdża, karta nie dostaje tła
  pod kursorem (reguła Two layouts and one threshold between them).
- Zamknięte „+ nowa postać” to przycisk przerywany wspólnej kontrolki (D-44; reguła Main button, secondary
  action and tab), na całe pole karty, wysoki na co najmniej 150 px w układzie komputera i 56 px w układzie
  telefonu. Dotknięcie otwiera w tym samym miejscu kafelek z przerywaną ramką w `control-border`, którą
  rysuje arkusz Siedziby, bo pole i „Załóż” nie są tym przyciskiem; rośnie z treścią ponad 150 px. W nim
  znaczek i nazwa archetypu nowej postaci w `text-secondary`, pole „Imię nowej postaci”, przycisk główny
  „Załóż” (D-274) i pod nimi akcja poboczna „Anuluj” (D-275); fokus przechodzi do pola. „Załóż” i Enter w
  polu zakładają postać z imienia (D-52), a „Anuluj” i Escape w polu zamykają kafelek bez zakładania i
  czyszczą pole; po każdym z nich fokus dostaje zamknięte „+ nowa postać”, które staje w miejscu pola
  (reguła Focus does not fall to the page). Imię puste po obcięciu zostawia kafelek otwarty z „Wpisz imię
  postaci.” pod polem, w stanie błędu pola (D-52, D-44). Przy pustej drużynie kafelek stoi otwarty od razu,
  bez „Anuluj”, a Escape go nie zamyka (D-51).
- Karty i ich kontrolki mieszczą się przy obszarze strony 360 px bez przewijania w bok i bez napisu poza
  ramką, a każda kontrolka trzyma cel dotyku (D-396); reguł układu telefonu nie sprawdza test, tylko agent w
  przeglądarce (reguła A change is checked in both layouts).
- Zakładka nie wnosi nowej roli ani znaczenia roli; zielona ramka i kropka to użycie `positive`, które podaje
  D-39 i tabela Roles, a plakietka i jej objaśnienie biorą `highlight`, `control-border`, `panel` i `accent` w
  użyciach z D-40 i D-499. Długości, które nie są wymiarem układu, stoją w pliku tokenów (reguła No value in
  place of a design token).

### The section „Skrzynka” of Siedziba

- **Decision:** D-503 · D-502 · D-184 · D-475 · D-474 · D-471 · D-467 · D-416 · D-487 · D-27 · D-50 · D-40 · D-44 · D-275 · D-285 · D-396 · D-499
- **Invariant:** none
- **Good:** Zakładka „Skrzynka” z licznikiem „12 / 60” pod nazwą w `text-label`, a w jej karcie, bez nagłówka sekcji, u góry pasek zapełnienia z torem w `highlight` i wypełnieniem w `accent` na piątej części toru, pod nim siatka kwadratowych kafli: kafel patyków z liczbą 4 w prawym dolnym rogu w `text-strong` i każdy z dwóch tłuków jako osobny kafel bez liczby, w kolejności, w jakiej przybyły do skrzynki; kafel na `highlight` w ramce w `control-border`, bez zmiany pod kursorem, a kafel, którego szczegóły stoją otwarte, w ramce w `accent`; szczegóły w okienku 8 px pod kaflem, na `panel` w ramce w `accent`, bez cienia — ikona w kwadracie na `highlight` w ramce w `divider`, nazwa „Tłuk” w `text-strong`, „w skrzynce: 2” w `text-secondary`, opis, pary „Skąd” z nazwą w `text-label` i wartością w `text`, a przy tłuku jedna linia „16/22 ciosów, 14 obrażeń” w `text` — z „✕” w prawym górnym rogu; w układzie telefonu to samo jako arkusz od dołu z uchwytem, bez przyciemnienia ekranu pod nim; pod siatką, 32 px niżej, „Autorzy grafiki” w `text-secondary` w rozmiarze drobnym, które otwiera okno na środku ekranu z listą autorów.
- **Bad:** Skrzynka jako lista wierszy albo z nagłówkiem sekcji i liczbą sztuk w zakładce; dwa tłuki jako jeden kafel z liczbą 2 albo kafel tłuka z liczbą; szczegóły tłuka z „w skrzynce: 1” albo bez liczby; kafel bez własnego tła, który `highlight` bierze dopiero pod kursorem, albo w ramce w `divider`, z jaśniejszą ramką pod kursorem; kafel otwartych szczegółów w ramce w `selected`; puste kafle po ostatnim przedmiocie; „12 / 60” nad paskiem; okienko albo arkusz z cieniem, w ramce w `divider` albo z przyciemnieniem ekranu pod arkuszem; kafle w układzie telefonu zawsze w pięciu kolumnach albo prostokątne; w układzie komputera kliknięcie poza okienkiem, które je zamyka i nie działa, albo drugie kliknięcie otwartego kafla, które zamyka okienko; w układzie telefonu dotknięcie obok arkusza, które naciska też to, co leży pod palcem; „Autorzy grafiki” nad zakładkami, w jednej z nich albo jako złożona sekcja na dole Siedziby; okno „Autorzy grafiki” bez „✕”; wiersz egzemplarza z przyciskiem albo odnośnikiem.

Zakładka „Skrzynka” Siedziby (D-503, D-184) stoi w karcie sekcji, bez nagłówka sekcji, bo nagłówkiem sekcji,
która stoi w zakładce, jest nazwa zakładki (reguła The section „Drużyna” of Siedziba); jej licznik „{sztuki} /
{pojemność}” stoi pod nazwą zakładki, a nie w karcie. Szczegóły przedmiotu i okno „Autorzy grafiki” leżą nad
ekranem, a jak je pisać, mówią wspólne części: „Blok nad ekranem jest wspólną częścią widoku,
`src/browser/view/over-screen.tsx` z arkuszem `src/browser/over-screen.css`; treść szczegółów przedmiotu jest
wspólną częścią, `src/browser/view/item-details.tsx` z `src/browser/item-details.css`; obrazek postaci na
karcie i w karcie nagłówka jest wspólną częścią, `src/browser/view/character-portrait.tsx` z
`src/browser/character-portrait.css`; plakietka wskrzeszeń jest wspólną częścią,
`src/browser/view/resurrection-plaque.tsx` z `src/browser/resurrection-plaque.css`.” Wygląd siatki i kafli stoi w `src/browser/headquarters.css` i, dla
kafla jako wspólnej kontrolki, w `src/browser/styles.css`.

- U góry zakładki stoi pasek zapełnienia skrzynki (D-184), wysoki na 6 px, z promieniem 3 px, tor w
  `highlight` i wypełnienie w `accent` (D-499). Pokazuje udział sztuk wszystkich przedmiotów razem w
  pojemności skrzynki, bez najmniejszej szerokości wypełnienia; przy pustej skrzynce stoi sam tor nad zdaniem
  „Skrzynka jest pusta.” w `text-secondary`. Pasek jest ukryty przed czytnikiem ekranu, bo liczby niesie
  licznik pod nazwą zakładki. Liczba „{sztuki} / {pojemność}” stoi tylko pod nazwą zakładki, nie nad paskiem,
  jak rysuje makieta (D-184).
- Pod paskiem stoi siatka kwadratowych kafli (D-503, D-475, D-474), każdy z ikoną swojego przedmiotu (D-27)
  30 × 30 px pośrodku, z odstępem 6 px między kaflami i z promieniem 6 px. W układzie komputera kafel ma
  56 × 56 px i tyle kolumn po 56 px, ile się mieści. W układzie telefonu siatka ma tyle kolumn, ile się
  mieści, każdą co najmniej 56 px szeroką i równo rozciągniętą do szerokości rzędu, a kafel jest zawsze
  kwadratem, wysokim na szerokość swojej kolumny: przy obszarze strony 360 px pięć kafli po około 58 px, jak
  na makiecie, a w szerszym oknie układu telefonu więcej kafli w rzędzie. Od pięciu kolumn makiety odchodzi
  się tu, bo wymaga tego „square tiles” z D-503; liczba kolumn zależy od szerokości rzędu, nie od liczby
  kafli, a późniejsza zmiana nie sprowadza szerszego rzędu z powrotem do pięciu kolumn. Kafel w układzie
  telefonu ma bok co najmniej 56 px, więc trzyma cel dotyku (reguła Everything is done by touch, and every
  control holds the touch target). Siatka kończy się na ostatnim przedmiocie albo egzemplarzu, bez pustych
  kafli po nich, które rysuje makieta.
- Przedmiot liczony w sztukach stoi jednym kaflem z liczbą sztuk w prawym dolnym rogu w rozmiarze 11 px,
  którego skala tekstu nie ma, w `text-strong`; każdy egzemplarz rodzaju trzymanego egzemplarzami stoi
  osobnym kaflem, bez liczby. Kafle stoją w kolejności danych gry, a egzemplarze jednego rodzaju w
  kolejności, w jakiej przybyły do skrzynki, nie w kolejności ich obrażeń ani zużycia (D-474, D-475). Dwa
  egzemplarze o tych samych liczbach to dwa kafle.
- Kafel jest wspólną kontrolką, rodzajem wspólnego przycisku „kafel przedmiotu” (D-44), nigdy `<button>`
  Siedziby z klasą własną ani odmianą kafelka miejsca wyposażenia albo plakietki przedmiotu; jego wygląd
  stoi we wspólnym arkuszu `src/browser/styles.css`, a stany pokazuje strona wszystkich stanów (reguła States
  of shared controls). Stoi stale na tle `highlight`, w ramce w `control-border`, a pod kursorem tła i ramki
  nie zmienia (D-40); jaśniejszej ramki pod kursorem, którą rysuje makieta, nie ma. Dopóki stoją jego
  szczegóły, kafel ma ramkę w `accent` grubości 2 px (D-499), nie w `selected`. Kafel podaje nazwę
  przedmiotu, a egzemplarz swoje słowa z liczbami (D-475, D-467, D-471), podpisem przeglądarki (`title`),
  który czyta też czytnik ekranu; czytnikowi ekranu kafel przedmiotu liczonego mówi „{nazwa}: {n}”, na
  przykład „patyk: 4”.
- Kliknięcie albo dotknięcie kafla otwiera jego szczegóły (D-503): w układzie komputera okienko przy kaflu,
  w układzie telefonu arkusz wysuwany od dołu ekranu (D-396). Oba stoją nad ekranem na `panel` w ramce w
  `accent` (D-40, D-499) i nie rzucają cienia, a pod arkuszem ekran nie jest przyciemniony; makieta rysuje
  cień i przyciemnienie, a od niej odchodzi się tu świadomie, tak samo jak przy menu „Konto”: blok nad
  ekranem, którego samouczek nie przyciemnia, odcina się bursztynową ramką, a nie cieniem. Okienko ma
  szerokość 300 px, promień 8 px i odstęp treści 14 px u góry i u dołu i 16 px z boków. Arkusz stoi na całą
  szerokość okna przy jego dolnej krawędzi, z promieniem 16 px u góry, ramką tylko u góry, odstępem 20 px u
  góry, 16 px z boków i 24 px u dołu i z uchwytem 40 × 4 px w `control-border` pośrodku górnej krawędzi;
  ma najwyżej 80 % wysokości okna, a gdy treść jest dłuższa, przewija się ona w arkuszu, z uchwytem i „✕”
  na miejscu (jak okno końca przejścia, reguła The end-of-run window). Arkusz wysuwa się tylko przy
  ustawieniu systemu bez ograniczenia ruchu, w regule `@media (prefers-reduced-motion: no-preference)`, z
  czasem ruchu w regule i jego źródłem w komentarzu obok (reguła The body row of a map run, akapit o
  czasach ruchu wiersza), a przy ograniczeniu ruchu staje od razu.
- Okienko szczegółów otwiera się 8 px pod swoim kaflem; gdy miejsce od dolnej krawędzi kafla do dolnej
  krawędzi okna przeglądarki go nie mieści, a miejsce nad kaflem mieści, otwiera się 8 px nad kaflem; w obu
  wypadkach stoi nie dalej w prawo, niż pozwala obszar. Okienko w układzie komputera stoi w stronie i
  przesuwa się z kaflem; przewinięcie strony w układzie telefonu zamyka arkusz, a zmiana układu przy
  szerokości 1280 px zamyka otwarte szczegóły.
- Szczegóły zamykają „✕”, kliknięcie albo dotknięcie poza nimi i klawisz Escape (D-503); co poza tym robi
  kliknięcie poza nimi, zależy od układu. W układzie komputera kliknięcie poza okienkiem zamyka je i działa
  tam, gdzie trafiło — kliknięcie innego kafla od razu pokazuje jego szczegóły, kliknięcie zakładki ją
  przełącza — a drugie kliknięcie otwartego kafla zostawia jego szczegóły otwarte. W układzie telefonu pod
  arkuszem leży warstwa bez wyglądu na cały widoczny ekran, nad kaflami, która bierze każde dotknięcie poza
  arkuszem i tylko go zamyka, więc do szczegółów innego kafla gracz dotyka drugi raz, a drugie dotknięcie
  otwartego kafla trafia w warstwę i zamyka arkusz; to inna zasada niż przy menu „Konto” (D-285), przy
  którym dotknięcie obok działa na to, co leży pod palcem, i warstwa bez wyglądu nie jest pozostałością po
  zdjętym przyciemnieniu. Przy otwarciu fokus zostaje na kaflu. Szczegóły zamknięte „✕”, klawiszem Escape
  albo dotknięciem warstwy pod arkuszem dają fokus kaflowi, którego szczegóły stały otwarte, albo zakładce
  „Skrzynka”, gdy tego kafla już nie ma; zamknięte kliknięciem poza nimi w układzie komputera zostawiają
  fokus tam, gdzie kliknięcie padło, a na kaflu, gdy to miejsce fokusu nie przyjmuje.
- Gdy skrzynka zmienia się pod otwartymi szczegółami — pętla zarobkowa oddaje łup, „Odbierz”, zmiana
  wyposażenia — szczegóły przedmiotu liczonego idą za jego rodzajem i mówią nową liczbę, a szczegóły
  egzemplarza idą za tym egzemplarzem: na jego miejscu, gdy tam stoi, inaczej jako pierwszy równy mu
  egzemplarz, jak akt wyboru w D-461; zamykają się, gdy takiego nie ma. Ramka w `accent` idzie za nimi.
- Treść szczegółów (D-503, D-416, D-487; część wspólna `src/browser/view/item-details.tsx`): ikona
  przedmiotu 40 × 40 px w kwadracie na tle `highlight` w ramce w `divider`, z promieniem 6 px i odstępem
  5 px; obok niej nazwa w `text-strong` w rozmiarze nazwy, a pod nią „w skrzynce: {n}” w `text-secondary` w
  rozmiarze drobnym, {n} będące liczbą sztuk tego przedmiotu w skrzynce, także w szczegółach egzemplarza —
  przy dwóch tłukach szczegóły każdego z nich mówią „w skrzynce: 2”. Pod nimi opis przedmiotu z danych gry,
  a pod opisem fakty jako pary nazwa–wartość, nazwa w `text-label`, wartość w `text`: „Skąd” i wartości
  bazowe tak, jak podaje je ekran Wiedza dla tego przedmiotu (reguła The screen Wiedza). Każda linia, którą
  Wiedza pisze, dzieli się przy pierwszym dwukropku na parę: „Skąd” i reszta przy każdym pochodzeniu,
  „Bazowo, bez wprawy i umiejętności” i części złączone „ · ” przy wartościach bazowych, tak że żadne słowo
  Wiedzy nie ginie; przedmiot bez pochodzenia i wartości bazowych nie ma par. Przy egzemplarzu jego liczby
  słowami jego rodzaju stoją jedną linią w `text` między opisem a parami, bez nazwy pola, słowami linii, którą
  ekran Postać pokazuje nad wyborem miejsca (`pieceWords` w `src/browser/view/gear-lines.ts`, D-461,
  D-467), bez jej początku „{Przedmiot} — ”, bo nazwa przedmiotu stoi tuż wyżej: „16/22 ciosów, 14
  obrażeń”, nie „Tłuk — 16/22 ciosów, 14 obrażeń”. W prawym górnym rogu stoi „✕” w wysokości zwykłego
  przycisku, bez ramki i bez bocznego odstępu (reguła Main button, secondary action and tab).
- Odnośnik „Autorzy grafiki” stoi jako ostatnia rzecz ekranu, 32 px pod treścią zakładki, poza kartą, w
  `text-secondary` i w rozmiarze drobnym, jako akcja poboczna drugiego rodzaju, który D-275 daje temu odnośnikowi
  obok akcji pod formularzem. Otwiera treść sekcji autorów grafiki
  tak, jak stoi ona w złożonej sekcji karty logowania (D-27), w oknie nad ekranem: w układzie komputera na
  środku ekranu, z listą przewijaną w nim, gdy jest dłuższa niż okno, w układzie telefonu jako arkusz od dołu,
  jak szczegóły przedmiotu. Okno nazywa nagłówek „Autorzy grafiki”, a lista stoi w nim rozwinięta, bez
  drugiego zwijania. Stoi na `panel` w ramce w `accent`, bez cienia. W układzie komputera ma szerokość karty
  logowania, 400 px (D-96), promień 12 px okna końca przejścia i odstęp treści 14 px u góry i u dołu i 16 px
  z boków; w układzie telefonu to arkusz na całą szerokość okna, także szerszego niż 400 px, z promieniem,
  ramką, odstępami i uchwytem arkusza szczegółów; w obu układach ma najwyżej 80 % wysokości okna, a lista
  przewija się w nim. Zamykają je „✕” w prawym górnym rogu, w wysokości zwykłego przycisku, bez ramki i bez
  bocznego odstępu, kliknięcie albo dotknięcie poza nim i klawisz Escape: w układzie komputera kliknięcie
  poza oknem działa tam, gdzie trafiło, jak przy okienku szczegółów, a w układzie telefonu pod arkuszem leży
  ta sama warstwa bez wyglądu co pod arkuszem szczegółów, która bierze dotknięcie poza nim i tylko go
  zamyka. Przy otwarciu fokus przechodzi na samo okno, jak w oknie końca przejścia, także na arkusz.
  Okno „Autorzy grafiki” zamknięte „✕”, klawiszem Escape albo dotknięciem warstwy daje fokus odnośnikowi
  „Autorzy grafiki”, a zamknięte kliknięciem poza nim zostawia go tam, gdzie kliknięcie padło, a na
  odnośniku, gdy to miejsce fokusu nie przyjmuje. W układzie telefonu odnośnik, który stoi sam, a nie w
  zdaniu, ma cel dotyku `--touch-target-min` (D-396). Złożona sekcja na karcie logowania zostaje (D-27).
- Pusta skrzynka ma w miejscu siatki „Skrzynka jest pusta.” w `text-secondary` pod samym torem paska (D-184).
- Egzemplarze stoją osobno tylko tu i w wyborze miejsca na ekranie Postać; okno końca przejścia i listy
  planu wyprawy liczą je po rodzaju, na przykład „tłuk 2” (D-475), więc ta reguła ich nie dotyczy.
- Siatka mieści się przy obszarze strony 360 px bez przewijania w bok i bez napisu poza ramką, a arkusz i
  okno nie przewijają się w bok (reguła Nothing scrolls to the side in the phone layout, and no text
  crosses its frame); reguł układu telefonu nie sprawdza test, tylko agent w przeglądarce (reguła A change
  is checked in both layouts).
- Zakładka nie wnosi nowej roli ani znaczenia roli; `highlight`, `control-border` i `accent` stoją tu w
  użyciach, które podają D-40 i D-499. Długości, które nie są wymiarem układu, stoją w pliku tokenów
  (reguła No value in place of a design token).

### The chronicle of a map run

- **Decision:** D-343 · D-344 · D-311 · D-130 · D-39 · D-40 · D-46 · D-325
- **Invariant:** none
- **Good:** Wpis „Zbierz — Patyk” w `text`, minuta „212” w `text-label` i odkrycie w `discovery`; pusta kronika w `text-secondary`.
- **Bad:** Minuta „Minuta 212” przy wpisie; wszystkie wpisy w jednym kolorze; filtry narysowane jako zakładki.

Obszar pod światem na ekranie przejścia, pod rysunkiem mapy i linią kafelka,
ma zakładki „Kronika” i „Teren”, a na starcie przejścia wybrana jest „Kronika”
(D-311). Kronika stoi tak:

- Rząd siedmiu przycisków filtra — „Wszystko”, „Odkrycia”, „Czynności”, „Walka”,
  „Moje zmiany”, „Passa”, „Świat” — to przyciski wybrane w grupie, jak przyciski
  tempa (D-130), w kształcie zaokrąglonych pigułek (reguła Main button, secondary
  action and tab): jeden naraz, „Wszystko” na starcie przejścia. Filtr nie jest
  zakładką (D-343), a jego tekst ma czcionkę wspólnego przycisku, nie Geist
  Mono.
- Lista stoi na tle `panel` i cała jest w Geist Mono (D-46), a najnowszy wpis
  stoi u góry.
- Minuta gry stoi sama, jako liczba, w kolumnie po lewej, w roli `text-label`;
  obok stoi tekst wpisu w roli jego rodzaju (D-343, D-344): odkrycie w
  `discovery`, zmiana gracza w `player-change`, utrata passy w `danger`,
  czynność i walka w `text`, śmierć i „Ognisko wygasło” w `text`, rozwiązanie
  mapy w `positive`.
- Pusta kronika i filtr bez wpisów mówią „Nic tu jeszcze nie ma.” w
  `text-secondary`, jak „Nic nie pasuje do „{zapytanie}”.” na ekranie Mapy (D-343, D-325).

Żadna z tych części nie dostaje nowej roli, barwy ani wartości; wartości stoją
w pliku tokenów, a kod kroniki w `src/browser/view/tabs-area.tsx`.

### The end-of-run window

- **Decision:** D-368 · D-311 · D-322 · D-173 · D-132 · D-122 · D-124 · D-185 · D-216 · D-188 · D-208 · D-323 · D-44 · D-45 · D-275 · D-276 · D-285 · D-370 · D-39 · D-40 · D-42 · D-43 · D-46 · D-47 · D-279 · D-396 · D-499
- **Invariant:** none
- **Good:** Okno po śmierci z tytułem „Mag zamarzł” w `text-strong` na `panel`, w ramce w `accent` i z cieniem, z nazwami sekcji jako nagłówkami sekcji bez własnych kart i z „Restart” zwykłym przyciskiem, nad nim pasek menu i wiersz ostrzeżeń, pod nim przyciski „Restart”, „Zakończ” i „Otwarte: …” stojące w polu widzenia, gdy sekcje się przewijają; Escape zamyka okno, a nagłówek ekranu ma wtedy „Koniec przejścia”; odkrycie z końca przejścia nazwane w oknie samym tekstem w `discovery`, bez przycisku.
- **Bad:** Okno przykrywające pasek menu; okno z zasłoną za sobą; okno w ramce `divider` albo bez cienia; sekcja okna we własnej karcie; „Restart” jako przycisk niszczący; przycisk zrobiony w oknie osobnym `<button>` albo z czcionką Geist Mono; pasek czasu w roli, której nie ma w tabeli Roles; Escape czytany na dokumencie; przycisk przy tekście odkrycia w oknie.

Okno końca przejścia, `src/browser/view/end-window.tsx`, jest pierwszym oknem
nad ekranem gry. Otwiera się samo, gdy przejście ręczne kończy się śmiercią
postaci albo ukończeniem mapy — po efekcie tego końca w scenie, żeby go było widać, a od razu tam,
gdzie scena pokazuje ostatni obraz od razu (D-311, D-322) — i otwiera się znowu przy każdym wejściu na ekran
zakończonego przejścia (D-368). Jego treść i kolejność podaje D-368, jego
teksty — `src/browser/view/end-window-lines.ts`; ta reguła podaje, jak okno
wygląda, jak przykrywa ekran, jak się zamyka i jak bierze fokus. Reguły okna
stoją w `src/browser/run-screen.css` pod klasami `end-window`.

Jak przykrywa ekran:

- Póki okno stoi, ekran przejścia — jego nagłówek i trzy obszary pod nim — nie
  jest pokazany: elementy mają atrybut `hidden` i zostają w drzewie. Pasek menu
  z wierszem ostrzeżeń pod nim stoi nad oknem i działa, więc nieudany zapis
  (D-208) i awaria gry (D-323) są widoczne, a kliknięcie w pasek opuszcza
  ekran przejścia (D-311, D-368). Okno nie przykrywa paska menu.
- Okno nie ma zasłony ani tła za sobą. Stoi na tle `panel` z tekstem w `text` i ramką w `accent`
  o grubości `--frame-width`, z rogiem zaokrąglonym o promieniu 12 px (D-40, D-499), w kolumnie
  treści ekranu, tak szerokim jak ta kolumna w układzie komputera i w układzie
  telefonu (D-370, D-280), o takiej wysokości, że pod nim zostaje
  miejsce na pasek menu i wiersz ostrzeżeń.
- Okno rzuca cień okna samouczka. Stoi w miejscu ekranu przejścia (D-311), więc pod jego dolną
  krawędzią i po bokach nic nie zostaje pod ręką i cień nie przyciemnia takiego tekstu; tekst paska
  menu nad nim, na `page`, trzyma próg D-42 także przy brzegu cienia.
- Najwyższą wysokość okna zadaje `max-height` w jednostce `vh`, a w układzie
  telefonu w `svh`, wysokości okna z widocznym paskiem adresu, bo okno otwiera
  się przy stronie przewiniętej do góry, gdy pasek adresu telefonu stoi: wymiar
  układu, którego D-43 nie liczy jako wartości wpisanej zamiast tokenu. Jej wartość
  stoi w regule `end-window` w `src/browser/run-screen.css`. Wyższa treść przewija
  się w oknie, nie wypycha go.
- Przewija się tylko część środkowa: nagłówek okna — napis „Koniec przejścia”,
  tytuł i „✕” — oraz rząd przycisków u dołu stoją w miejscu i są stale w polu
  widzenia (D-368).

Jak się zamyka i otwiera:

- „✕” i Escape zamykają okno i odsłaniają ekran; fokus idzie wtedy na
  „Koniec przejścia” w nagłówku ekranu. Escape czyta korzeń okna, nigdy
  dokument (D-370).
- „Koniec przejścia” w nagłówku ekranu otwiera okno znowu. Stoi przed „Restart”,
  póki okno jest zamknięte po końcu przejścia; gdy okno stoi, nagłówek jest
  ukryty razem z ekranem (D-311, D-368).
- „Restart” zaczyna przejście od nowa, „Zakończ” i „Otwarte: {mapa} →” kończą
  je i opuszczają ekran. Gdy kopia ma niezapisane zmiany, te dwa przyciski
  zamiast tego zamykają okno i stawiają pytanie „Zapisać, odrzucić, wrócić?”
  w panelu kopii; okno nie stoi, póki pytanie stoi, i po „Wróć” zostaje
  zamknięte, aż gracz otworzy je przyciskiem „Koniec przejścia” (D-173).

Jak role, czcionka i wspólne kontrolki składają okno; żadna część nie dostaje
nowej roli ani wartości:

- Tytuł jest w `text-strong`, a po ukończeniu mapy w `positive` (D-132, D-39);
  napis „Koniec przejścia” nad nim wygląda jak nagłówek grupy, a nazwy sekcji
  są nagłówkami sekcji bez własnych kart, bo okno jest już blokiem na `panel`
  (reguła Section headings, group headings and cards); sekcje
  oddziela linia w `divider`. Treść sekcji jest w `text`, numer reguły w „Nie
  zadziałały ani razu” w `text-label`.
- Wiersz tego, co koniec dał albo kosztował, jest w `text-secondary`, a w
  `danger`, gdy wskrzeszenie nie miało żadnego użycia (D-185, D-216). Odkrycie stoi w
  `discovery` z belką w kolorze tego tekstu (D-279), jak pasek odkrycia, i bez
  przycisku (D-122).
- „Ostatnie minuty” i akapit ostatniego starcia stoją czcionką Geist Mono jak
  kronika (D-46), minuta w `text-label`, a tekst wpisu w roli swojego rodzaju
  jak w kronice (reguła The chronicle of a map run). Reszta okna stoi czcionką
  tekstu gry.
- Najdłuższa passa stoi w klasach paska wymagania z nagłówka: tor w `highlight`,
  wypełnienie w `text`, a spełniona — nazwa, liczby i wypełnienie w `positive`
  (D-135, D-133, D-40).
- Pasek czasu „Na co poszedł czas” ma tor w `highlight` i kawałki wypełnione w
  `text`, rozdzielone odstępem o szerokości `--frame-width`; długość kawałka
  jest jego udziałem w minutach, a pod paskiem stoi legenda z nazwą i procentem,
  procent w `text-label`. Jego wysokość to stopień skali odstępów, `--space-s`,
  nie `--bar-width`. Kawałki mają jeden kolor, `text`, i odróżnia je kolejność,
  szczelina, długość i legenda pod paskiem w tej samej kolejności co kawałki;
  serii wypełnień ani koloru przy pozycji legendy nie ma.
- Wszystkie przyciski okna — „✕”, „Restart”, „Zakończ” i „Otwarte: …” — to
  wspólne przyciski `ReactButton` (D-44): okno nie tworzy własnego elementu
  `<button>`, nie ustawia ich czcionki i nie zmienia ich wyglądu. „Zakończ” jest
  przyciskiem niszczącym, a „Restart” i pozostałe są zwykłymi (D-44, D-311);
  „✕” stoi bez ramki i bez bocznego odstępu, w wysokości zwykłego przycisku i co najmniej
  tak szeroki, jak wysoki, jak „✕” podpowiedzi (reguła Main button, secondary action and tab); w oknie nie ma
  akcji pobocznej ani zakładki (D-275, D-276). Ostrzeżenie o przyciętym planie wyprawy
  stoi obok „Restart” w `warning` (D-188). Przy tekście odkrycia nie stoi żaden
  przycisk, bo grze nie wiadomo, w którym miejscu programu gracza reguła z tego,
  co odkryto, ma sens; regułę gracz dopisuje przez „+ reguła” (D-122, D-124).

Fokus:

- Korzeń okna to element `section` z `role="dialog"`, nazwany tytułem okna przez
  `aria-labelledby`, z `tabIndex` równym −1. Bierze fokus raz, gdy okno się
  pojawia, i nie bierze go więcej, póki stoi; kliknięcie w okno zostawia więc
  fokus w oknie i Escape działa.
- Część przewijana ma `tabIndex` równy 0: bez kontrolki w środku klawiatura nie
  ma inaczej jak ją przewinąć. Tab idzie po kolei: „✕”, część przewijana,
  kontrolki w niej, przyciski u dołu.
- Okno nie zatrzymuje fokusu w sobie i nie ma `aria-modal`; pasek menu nad nim
  zostaje osiągalny z klawiatury.
- Fokus każdego elementu okna, także korzenia po otwarciu, rysuje jedna reguła
  `:focus-visible` (reguła Visible focus, D-47); okno nie ustawia `outline`.

Strona wszystkich stanów nie ma próbki okna; jego przyciski stoją tam w swoich
stanach (D-45).

Otwarte dla człowieka:

- czy D-40 ma nazwać wypełnienie paska czasu w `text`, jak nazywa wypełnienie
  paska wymagania w nagłówku, i czy pasek ma mieć nazwaną grubość zamiast
  stopnia skali odstępów;
- użycie roli, które mieści się w słowach D-40, ale nie zostało zatwierdzone
  dla tego miejsca: tor paska czasu w `highlight`.

### The list of accounts

- **Decision:** D-410 · D-411 · D-281 · D-44 · D-39 · D-40 · D-325
- **Invariant:** none
- **Good:** Wiersz konta z rolą właściciela ma adres, stan, uprawnienie, rolę i trzy przyciski, bez „Zablokuj”; „Zablokuj” przy koncie gracza stoi w `danger` już w spoczynku, a pod kursorem dostaje dodatkowo tło `highlight`.
- **Bad:** Przycisk „Zablokuj” przy koncie z rolą właściciela; „Zablokuj” wykonane od pierwszego kliknięcia, bez potwierdzenia.

Ekran listy kont stoi pod `#/konta` i jest tylko dla konta z rolą właściciela
(D-281). Nie jest pozycją paska, więc żadna pozycja paska go nie znaczy; zamiast
tego nad listą stoi nagłówek „Panel właściciela” w `text-strong`, jak „Siedziba”
na swoim ekranie, także gdy lista się wczytuje albo jej nie udało się wczytać.
Pokazuje każde konto w jednym wierszu, posortowane po adresie (D-411):

- adres konta to nazwa wiersza, w `text-strong`, bo na niego patrzy się najpierw;
- stan blokady: konto zablokowane w `warning`, bo jego gra się nie wykona,
  konto odblokowane w `text`;
- uprawnienie do poprzedniego zapisu i rola (gracz albo właściciel) w `text`;
  jeśli wiersz podpisuje te wartości, podpisy stoją w `text-label`.

Wiersz nie pokazuje nic więcej o koncie niż te cztery rzeczy (D-411).

Przyciski każdego wiersza to wspólne przyciski (D-44) w stanach z reguły States
of shared controls:

- „Odblokuj”, „Nadaj uprawnienie do poprzedniego zapisu” i „Odbierz uprawnienie
  do poprzedniego zapisu” to zwykłe przyciski, w `text` na spoczynku; działają od
  razu, bez potwierdzenia; czekając na serwer, są wyłączone i zachowują napis,
  w `text-disabled`;
- „Zablokuj” to przycisk niszczący (D-411, D-44): w `danger` już w spoczynku,
  w każdym układzie, a pod kursorem dodatkowo na tle `highlight`; czekając na
  serwer, jest wyłączony i zachowuje napis. Przy koncie z rolą właściciela,
  także przy własnym, go nie ma.

Potwierdzenie „Zablokuj” stoi tak jak potwierdzenie „Zacznij od zera” (D-402):
pod wierszem, a w nim jedno zdanie o skutkach blokady w `warning` (sesje gracza
kończą się w każdej przeglądarce, odnośniki z maili przestają działać, a
odblokowanie tego nie przywraca), przycisk potwierdzający „Tak, zablokuj” jako
przycisk niszczący w tym samym wyglądzie co „Zablokuj”, i zwykły przycisk
„Wróć” (D-44), tak jak przy „Zacznij od zera”; potwierdzenie nie jest formularzem,
więc „Wróć” nie jest akcją poboczną (D-275). Zdanie i dwa przyciski stoją w jednym
rzędzie, który się zawija: w oknie szerokim przyciski stoją zaraz po zdaniu,
w wąskim, gdy zdanie nie zostawia im miejsca, pod nim; zdanie nie ma marginesu,
który spychałby przyciski na koniec szerokiego wiersza. Klik „Zablokuj”,
który otwiera potwierdzenie, nic nie wysyła. Przycisk „Tak, zablokuj” wysyła
blokadę. „Wróć” zamyka potwierdzenie i nic nie zmienia.

Lista bez kont stoi bez pozycji, z jednym zdaniem w `text-secondary`, jak puste
listy na ekranie Mapy (D-325). Odmowa serwera albo brak połączenia przy
wczytaniu listy stoi nad nią jednym zdaniem w `warning`, jak odmowa przy
formularzu (D-44). Każde z tych dwóch zdań to jedno zdanie, w podanej roli;
słowa pisze autor ekranu.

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
