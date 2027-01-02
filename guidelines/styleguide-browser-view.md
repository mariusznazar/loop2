# Styleguide guidelines — interfejs gry loop2 w przeglądarce

- **Discipline:** styleguide
- **Applies to:** browser-view

## When to read

Przed zmianą dowolnego pliku części `browser-view`; jej pliki wymienia
`foundations/part_map.md`.

## Roles

| Role | Kind | Meaning for the user | Text on it | Decision |
| --- | --- | --- | --- | --- |
| `page` | background | Tu jest gra; stoi też jako pasek pod obwódką fokusu przełącznika złączonych przycisków, jak przełącznika tempa. | `text` | D-40 · D-42 · D-501 · D-513 · D-534 |
| `panel` | background | To osobny, wydzielony blok. | `text` | D-40 · D-320 · D-365 · D-322 · D-513 · D-509 |
| `highlight` | background | Ten wiersz, tor albo kontrolka jest zaznaczona albo pod kursorem, a rzecz wyodrębniona na swojej karcie stoi na tym tle stale. | `text` | D-40 · D-500 · D-320 · D-133 · D-513 · D-509 · D-331 · D-334 · D-501 |
| `rule-winning` | background | Ta reguła programu wygrywa teraz. | `text` | D-40 |
| `rule-running` | background | Czynność tej reguły programu trwa teraz. | `text` | D-40 |
| `bracket` | background | Ta lista to nawias wstawiony w warunek edycji reguły albo grupy, jaśniejszy niż ramka całego warunku. | `text` | D-40 · D-42 · D-288 |
| `variable-field` | background | Tu stoi nazwa zmiennej funkcji. | `text-strong` | D-1208 · D-42 |
| `divider` | other | Tu kończy się jedna sekcja, a zaczyna następna. | — | D-40 · D-149 |
| `control-border` | other | To da się kliknąć albo wpisać. | — | D-40 |
| `bracket-border` | other | W nawiasie warunku to samo co `control-border` poza nim: to da się kliknąć albo wpisać. | — | D-40 · D-42 · D-288 |
| `variable-place` | other | Tę rzecz albo liczbę reguł można zrobić zmienną; turkusowe podkreślenie przerywane. | — | D-1208 · D-42 |
| `accent` | other | Tu działa gracz albo gra prowadzi tu jego wzrok. | — | D-499 · D-288 · D-274 · D-325 · D-329 · D-331 · D-533 |
| `on-accent` | other | Tekst głównego przycisku na jego wypełnieniu w `accent` i napis na wypełnieniu `selected`. | — | D-499 · D-40 · D-42 |
| `selected` | other | To jest wartość wybrana w ustawieniu. | — | D-40 · D-499 · D-288 |
| `condition-unmet` | other | Warunek tej reguły programu albo grupy reguł nie jest spełniony. | — | D-40 |
| `text-strong` | text | Nazwa, nagłówek albo wartość, na którą patrzy się najpierw. | — | D-40 · D-509 · D-320 · D-513 · D-331 |
| `text` | text | Treść do przeczytania. | — | D-40 · D-133 · D-513 |
| `text-secondary` | text | Opis, wyjaśnienie albo dopisek; stoi też jako nazwa niezaznaczonej pozycji paska menu. | — | D-40 · D-42 · D-276 · D-277 · D-447 |
| `text-label` | text | Nazwa pola, data, liczba albo miara obok treści albo słowo, które łączy warunki albo warunek z czynnością. | — | D-40 · D-276 · D-149 |
| `text-disabled` | text | Tego teraz nie da się użyć. | — | D-40 · D-513 |
| `running` | text | Ta czynność trwa teraz. | — | D-334 · D-308 · D-482 |
| `positive` | text | To działa, jest w porządku albo jest teraz aktywne. | — | D-39 · D-510 · D-320 · D-133 · D-331 · D-447 · D-509 · D-246 |
| `warning` | text | Uwaga: coś się nie wykona albo nie jest zapisane, także błędny wpis w polu. | — | D-39 · D-510 |
| `danger` | text | Grozi utrata postaci, postępu albo danych. | — | D-39 · D-509 |
| `discovery` | text | Odkryto coś nowego; stoi też jako wypełnienie plakietki „nowe” z napisem w `page` i jako kropka zakładki, w której coś nowego czeka. | — | D-39 · D-322 · D-416 · D-534 · D-535 |
| `player-change` | text | To zrobił gracz. | — | D-39 |
| `character` | other | Tu jest postać i tu właśnie idzie; cel kroku odróżnia kształt — cienka linia przerywana zamiast grubej ciągłej — nigdy kolor. | — | D-41 |
| `tile-hidden` | other | Tego miejsca jeszcze nie znasz. | — | D-41 |
| `tile-revealed` | other | To miejsce znasz; ikony mówią, co tu leży. | — | D-41 · D-512 |
| `tile-forest` | other | Na rysunku mapy podróży to miejsce znasz i leży w krainie „Las”. | — | D-41 · D-42 |
| `tile-wasteland` | other | Na rysunku mapy podróży to miejsce znasz i leży w krainie „Pustkowie”. | — | D-41 · D-42 |
| `tile-dead-zone` | other | Na rysunku mapy podróży to miejsce znasz i leży w krainie „Martwa strefa”. | — | D-41 · D-42 |
| `tile-edge` | other | Granica między kafelkami, nieodsłoniętymi i odsłoniętymi. | — | D-41 |
| `link-highlight` | other | Ten kafelek i ten wiersz listy odsłoniętych kafelków to to samo miejsce. | — | D-41 |
| `depleted` | other | Tego, co tu było, już nie ma. | — | D-41 |
| `focus` | other | Tu jesteś, obsługując grę klawiaturą. | — | D-41 |
| `satiety-fill` | other | Tyle sytości ma postać, a pomarańcz nie jest ostrzeżeniem. | — | D-39 · D-509 |
| `chill-zone` | other | Przy tej temperaturze ciało jest wychłodzone. | — | D-509 |
| `safe-zone` | other | Przy tej temperaturze ciało jest bezpieczne. | — | D-509 |
| `scale-marker` | other | Tu stoi wartość na swojej skali. | — | D-509 |
| `warming-frame` | other | Coś grzeje postać. | — | D-509 |
| `plate-move` | other | To czynność chodzenia albo zbierania. | — | D-40 · D-291 |
| `plate-fire` | other | To czynność ognia albo jedzenia. | — | D-40 · D-291 |
| `plate-combat` | other | To czynność walki albo leczenia. | — | D-40 · D-291 |
| `plate-crafting` | other | To czynność wytwarzania. | — | D-40 · D-291 |
| `plate-spells` | other | To czar. | — | D-40 · D-291 |
| `plate-unavailable` | other | Tej czynności teraz nie da się zrobić. | — | D-40 · D-291 |
| `plate-function` | other | To użycie funkcji. | — | D-40 · D-291 |

Tabela nie trzyma wartości: wartości ról stoją w pliku tokenów, który wskazuje
Where in code.

## Rules

### Each role in its meaning

- **Decision:** D-39 · D-40 · D-41 · D-42 · D-43 · D-133 · D-149 · D-246 · D-272 · D-276 · D-277 · D-291 · D-320 · D-322 · D-325 · D-331 · D-365 · D-447 · D-499 · D-500 · D-509 · D-510 · D-512 · D-513 · D-334 · D-308 · D-501 · D-288 · D-1208
- **Invariant:** none
- **Good:** Komunikat o błędnym wpisie pod polem liczby napisany w `warning`.
- **Bad:** Komunikat o błędnym wpisie w polu napisany w `danger`, bo wygląda groźniej.

Ekran używa każdej roli tylko w znaczeniu, które daje jej decyzja z tabeli
Roles. Nowe albo zmienione znaczenie roli to nowa albo zmieniona decyzja,
zatwierdzona przed kodem, który go używa; ta sama zmiana dostosowuje tabelę
Roles, a jej autor znajduje wiersze po identyfikatorze decyzji. Przegląd każdej
zmiany plików `browser-view` czyta użyte role wobec ich decyzji.

### Every background with its text

- **Decision:** D-38 · D-274 · D-499 · D-40 · D-42 · D-534 · D-535 · D-1208
- **Invariant:** none
- **Good:** Reguła panelu ustawia tło `var(--panel)` i kolor tekstu `var(--text)`, a reguła głównego przycisku tło `var(--accent)` i tekst `var(--on-accent)`.
- **Bad:** Element dostaje tło `var(--highlight)`, a żadna jego reguła nie ustawia mu koloru tekstu z roli; wypełnienie `var(--accent)` z tekstem w `text-strong`.

Rolę rodzaju `background` zapisuj zawsze razem z rolą rodzaju `text`, która
stoi na niej w tabeli Roles: element, któremu styl nadaje tło `page`, `panel`,
`highlight`, `rule-winning` albo `rule-running`, dostaje kolor tekstu `text`,
chyba że ma już inną rolę tekstu. Element albo jego część z inną rolą tekstu
zachowuje ją na każdym z tych pięciu teł, bo każda rola rodzaju `text` stoi
na wszystkich pięciu (D-39, D-40). Tak samo razem zapisuje się wypełnienie
w `accent` albo `selected` i tekst na nim: element z takim tłem, który niesie
tekst, dostaje kolor tekstu `on-accent` i żadnej innej roli (D-274, D-499,
D-40). `accent`, `selected` i `on-accent` są w tabeli rodzaju `other`, bo
trzymają inne pary niż tła i teksty wyżej. Przegląd zmiany tabeli Roles czyta
każde tło z jego tekstem. Ta reguła nie mówi, czy tor paska w `highlight` bez
tekstu — nad głową postaci, „Teraz” i wymagania warunku mapy w nagłówku,
którego nazwa i liczby stoją nad paskiem — potrzebuje roli tekstu.

### No value in place of a design token

- **Decision:** D-43 · D-46 · D-48 · D-349 · D-389 · D-445 · D-446 · D-272 · D-322 · D-550 · D-551 · D-552 · D-553 · D-554 · D-555
- **Invariant:** browser-view-token-values
- **Good:** Odstęp w arkuszu stylów zapisany przez `var()` z tokenu skali odstępów.
- **Bad:** Moduł TypeScript wpisuje do stylu elementu kolor zapisany szesnastkowo.

Pliki części `browser-view` czytają kolory, długości i czcionki z tokenów
projektowych pliku `src/browser/tokens.css`, w stylach przez `var(--…)`.

W plikach części poza plikiem tokenów wartością wpisaną zamiast tokenu jest:

- kolor w dowolnym zapisie — szesnastkowy, funkcyjny, nazwa koloru albo kolor
  systemowy — w stylach i w TypeScripcie;
- w stylach: rozmiar albo odstęp w `px`, `rem` lub `em`, nazwa czcionki oraz
  zapisane bez jednostki grubość linii, wzór przerywania, krycie i waga
  czcionki — i żadna inna wartość bez jednostki.

Nie jest nią: `0`, procent, rozmiar w `fr`, `vw` albo `vh`, słowo kluczowe
(`transparent`, `currentColor`, `inherit`, `none`), próg szerokości ekranu
w regule `@media`, geometria rysunku siatki, sceny i obozu liczona
w TypeScripcie, geometria obrazu krainy na pasie i na górze strony mapy
w dwukrotnym powiększeniu pikseli i położenia kółek zygzaka na pasie krainy,
liczone w TypeScripcie, klatki i położenia obrazków postaci — ludzika —
i zasobów sceny oraz obozu, atrybuty `width` i `height` obrazka, wymiar układu
— szerokość albo wysokość z jej minimum i maksimum, rozmiary kolumn siatki
układu — ani treść pliku ikony w `assets/icons/`.

Wartości, której tekst pliku nie pokazuje — koloru składanego w TypeScripcie
z liczb i wpisywanego do stylu — pilnuje przegląd zmiany (D-43).

Na scenie elementy strony nad płótnem dostają położenia jako procenty kadru.
Geometrię obrazu obozu w Siedzibie i jego zbliżenia, pasa obozu w oknach samouczka,
ludzika na ekranie Postać i obrazu krainy na
ekranie Mapy liczy TypeScript jako liczby pikseli obrazka razy rozmiar piksela
obrazka, a położenia kółek zygzaka jako liczby pikseli i procenty wysokości
pasa; liczby obozu i pole ludzika stoją w danych gry. Arkusze obozu, ekranu
Postać i wspólnego ludzika, który układa pasek klatek w procentach pola, nie
wpisują żadnej długości obrazka, a arkusz ekranu Mapy — żadnej długości obrazu
krainy (D-349, D-389, D-445, D-272).

Obrazek postaci na jej karcie w Siedzibie, w karcie nagłówka ekranu Postać, na
jej kafelku w karcie „Wyślij na wyprawę” i na jej przycisku w przełączniku
ekranu Mapy tego wyjątku nie ma: pole obrazka, rozmiar, w jakim rysowany jest
pasek klatek stania, i jego przesunięcie w polu, które pokazuje część klatki
w skali ułamkowej, są tokenami
`src/browser/tokens.css`, a czyta je arkusz części,
`src/browser/character-portrait.css` (D-446, D-272). Na kafelku pole ma 40 px,
pasek 240 × 60 px, a przesunięcie −10 px i −20 px, jak rysuje je makieta
(D-272). Na przycisku przełącznika pole ma 28 px, pasek 168 × 42 px,
a przesunięcie −7 px i −14 px, czyli kafelek w skali 0,7.
`src/browser/view/character-portrait.tsx` nie wpisuje żadnej liczby ani nazwy
pliku: nazwy plików warstw, ich klatkę i klatki stania bierze z danych gry
i ich nie zmienia (D-446, D-272, D-43).

### An icon keeps its own colours

- **Decision:** D-27 · D-40 · D-43 · D-291 · D-325 · D-512 · D-1060 · D-1243
- **Invariant:** none
- **Good:** Komórka „Zbierz” z ikoną przez `GameIcon` na polu `plate-move`, a wyłączona z szarym rysunkiem na szarym polu.
- **Bad:** Ikona niedostępnej czynności przygaszona przezroczystością; pole pod ikoną rzeczy; ikona czynności narysowana maską w kolorze tekstu.

Ikonę rzeczy, stworzenia, archetypu, budowli, czynności, funkcji i ruchu stworzenia rysuje jedno miejsce w kodzie,
`GameIcon` z `src/browser/view/controls/react-game-icon.tsx`, a pod ikoną czynności także pole jej
rodzaju, pod ikoną funkcji pole `plate-function`; dają je `actionLook` i `functionLook`
z `src/browser/view/icon-look.ts`. Szarość w wyłączonym przycisku daje arkusz, nie ekran.

Ikona ma 32 px, a tam, gdzie stoi w jednym wierszu tekstu albo ma mniej niż 24 px miejsca, 16 px.
Innej wielkości nie dostaje, bo tylko przy wielokrotności 16 px kwadraty rysunku są równe. Dwa
wyjątki: 24 px w kółku mapy, bo 32 px nie mieści się w kółku telefonu, i rysunek mapy (D-512).

### Visible focus

- **Decision:** D-42 · D-47
- **Invariant:** browser-view-focus-outline
- **Good:** Link zwiniętej sekcji wzmianek pokazuje obwódkę w roli `focus`, gdy dojdzie do niego klawiatura; po otwarciu ekranu przez zmianę adresu, gdy żadna kontrolka nie pokazywała obwódki, kontener ekranu ma fokus i nie rysuje obwódki — po przeładowaniu bierze go przy następnej zmianie adresu — a Tab prowadzi do pierwszej kontrolki z obwódką.
- **Bad:** `outline: none` na wspólnym przycisku albo obwódka ustawiana z TypeScriptu; jasna obwódka wokół całego ekranu po otwarciu go przez adres.

Kontrolką jest każdy element, na który przeglądarka pozwala wejść klawiaturą,
linki też; kod niczego nie oznacza. Fokus każdej kontrolki rysuje jedna reguła
`:focus-visible` w `src/browser/styles.css`: obwódka w roli `focus`, z grubością
i odsunięciem z pliku tokenów. Żaden inny styl ani kod części nie ustawia
`outline` ani `outline-*`, także z TypeScriptu i także po to, żeby obwódkę
wyłączyć; jedyny wyjątek to arkusz strony wszystkich stanów, który powtarza tę
regułę z drugim selektorem dla próbki stanu z fokusem.

Kontener ekranu, na który strona przenosi fokus ze skryptu (element
z `tabindex="-1"`, do którego klawiatura nie dochodzi sama), zachowuje fokus,
żeby czytnik ekranu i klawiatura zaczynały od ekranu, ale nie rysuje obwódki,
chyba że kontrolka, która trzymała fokus dotąd, pokazywała własną, bo to znak
klawiatury; obwódka kontrolki, do której doszła klawiatura, zostaje bez zmiany.
Po „Spróbuj ponownie” w panelu właściciela kontener nie rysuje obwódki także
wtedy, gdy gracz nacisnął przycisk klawiaturą, i tak samo ekran otwarty
klawiszem, gdy naciśnięty przycisk zniknął razem z poprzednim ekranem, na
przykład po „Wejdź” na ekranie Mapy. Powód: przycisk znika, a obwódka wokół
całego ekranu nie wskazuje niczego, co da się nacisnąć; następny Tab prowadzi do
pierwszego przycisku.

Nowa kontrolka albo nowy link pokazuje fokus bez żadnego dodatku. Obwódkę
wyłączoną w nietypowy sposób łapie dopiero przegląd.

### Contrast of every pair

- **Decision:** D-39 · D-40 · D-41 · D-42 · D-43 · D-133 · D-149 · D-246 · D-272 · D-276 · D-277 · D-320 · D-322 · D-325 · D-331 · D-365 · D-447 · D-499 · D-500 · D-509 · D-510 · D-512 · D-513 · D-334 · D-501 · D-288 · D-416 · D-534 · D-535 · D-1208
- **Invariant:** design-token-contrast
- **Good:** Nowa wartość `text-label` w pliku tokenów ma co najmniej 4,5:1 na `page`, `panel`, `highlight`, `rule-winning` i `rule-running`.
- **Bad:** Jaśniejsza wartość `tile-hidden`, przy której `tile-revealed` ma wobec niej mniej niż 3:1.

Pary i ich progi, liczone z pliku tokenów, podają D-42 i niezmiennik
`design-token-contrast`; poza nimi:

- próg 2:1 toru paska wprawy drzewa, `text-disabled` (D-513), jest po to, żeby
  tor nie zlał się z tłem, na którym stoi;
- ramki w `accent` bloku nad ekranem, której D-40 daje 3:1 wobec kolorów,
  których dotyka, żadna para testu nie sprawdza na `rule-winning`
  i `rule-running` pod podniesioną kopią przeciąganej reguły ani na `bracket`
  pod menu „⋯” wiersza warunku, więc przy zmianie jednej z tych wartości
  sprawdza je przegląd;
- brak cienia pod okienkami i arkuszami nad ekranem i pod menu „⋯” oraz brak
  przyciemnienia ekranu pod arkuszem to świadomy wyjątek od zasady, że od
  makiet odchodzi się tylko tam, gdzie wymusza to próg kontrastu: cień
  i przyciemnienie makiet rozjaśnione do progu D-42 nie oddałyby tego, co
  makiety rysują, a dołożyłyby wartości do przeliczania; blok, którego
  samouczek nie przyciemnia, odcina się od ekranu bursztynową ramką, tak samo
  jak menu „Konto”;
- jasny środek kreski temperatury w `text-strong` styka się tylko z jej
  ciemnymi bokami i nie dokłada pary: od przerw między strefami, które
  pokazują `panel`, odróżnia go próg `text-strong` na `panel`, a od boków — ich
  ciemność przy 3:1 wobec stref;
- przygaszona faza pulsowania alarmu jest wyjątkiem od progu 3:1 nie tylko dla
  wypełnienia (D-509), lecz także dla kreski skali razem z jej strefą: próg
  trzyma pełny kolor, a alarm niosą przez cały czas czerwona liczba i dopisek.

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
  przy wyborze na ekranie Postać (D-40). Własne tło, w `highlight`,
  mają stale cztery rodzaje przycisku, które stoją na swojej karcie jako rzecz
  wyodrębniona: kafelek miejsca wyposażenia, kafel przedmiotu, kafel rzeczy i przycisk
  objaśnienia (D-40);
- hover — tło `highlight` (D-40), ramka i rola tekstu bez zmiany; cztery rodzaje
  ze stałym tłem `highlight` pod kursorem nie zmieniają niczego, ani tła, ani
  ramki;
- visible focus — obwódka z reguły Visible focus, odsunięta od kontrolki
  o `--focus-offset`, więc nie dotyka bursztynu;
- disabled — tekst w `text-disabled`; wyłączony kafel przedmiotu ma treść
  w `text-disabled` i ramkę w `control-border`, jak wyłączony zwykły przycisk;
- error — w polach przyjmujących wpis ramka i komunikat pod polem w `warning`;
- empty — w listach i polach: lista bez pozycji, puste pole z podpowiedzią
  w `text-label`;
- loading — dotyczy kontrolki, która czeka na odpowiedź serwera (D-44, D-514):
  przycisk jest wyłączony, przycisk wysyłający formularz zmienia napis, a pola
  tego formularza są wyłączone. Nie ma ruchomego wskaźnika. Wyłączony przycisk
  traci fokus klawiatury, więc ekran po odpowiedzi przywraca go na kontrolce,
  od której gracz zaczął. Odpowiedź na prośbę o odnośnik do zmiany hasła
  (D-222) niczego nie odmawia, więc nie stoi w `warning`; ma belkę o grubości
  `--bar-width`.

Pole hasła to pole tekstowe z ukrytym wpisem (przeglądarka maskuje znaki)
i ma te same stany co ono. Pole z widoczną etykietą stawia jej tekst nad polem
w `text-label`.

Kontrolki odstępujące od tej listy stanów:

- `src/browser/view/controls/react-button.tsx`
  — główny przycisk (D-274): pod kursorem nie bierze tła `highlight`, bo tekst
  w `on-accent` miałby na nim kontrast około 1,2:1. Odnośnik w tym wyglądzie,
  „Wybierz mapę →” na ekranie Postać (D-274, D-447), ma te same stany.
- `src/browser/view/controls/react-button.tsx`
  — akcja sekcji (D-274): loading dotyczy przycisku oceny „Oceń na 12 ziarnach”,
  który na czas liczenia oceny jest wyłączony i czyta „Oceniam…”, choć na serwer
  nie czeka (D-329, D-439).
- `src/browser/view/controls/react-button.tsx`
  — akcja poboczna (D-275): gdy formularz czeka na serwer, jest wyłączona.
  Spoczynek: bez odstępów po bokach, więc zaczyna się równo z polami; pod
  kursorem tekst w `text`, a tło zostaje bez zmiany, bez `highlight`.
- `src/browser/view/controls/react-button.tsx`
  — zakładka (D-276): nazwa stoi w rozmiarze `--font-size-body`; wybrana ma wagę
  `--font-weight-emphasis`, a jej linia u dołu grubość `--bar-width`. Licznik pod
  nazwą stoi drobnym pismem (`--font-size-label`). Zakładka ma tę samą wysokość
  z licznikiem pod nazwą i bez niego, żeby pasek nie skakał, gdy licznik znika
  przy zerze. Wyłączona, gdy formularz czeka na serwer, zachowuje linię wyboru.
- Pasek zakładek (D-276), wspólna kontrolka w `src/browser/view/controls/`, która
  trzyma zakładki; sam nie jest przyciskiem. Stoi na tle powierzchni, na której
  leży (`page`, a na karcie logowania `panel`). Powód odstępstwa: pasek nie jest
  przyciskiem ani polem.
- `src/browser/view/controls/react-button.tsx`
  — zwijak (D-500). „Autorzy grafiki” to podpis wiersza zwijaka w `text-secondary`
  drobnym pismem, bez belki i bez karty; sekcją jest to, co zwijak rozwija. Powód
  odstępstwa: pod kursorem odpowiada cały wiersz, nie sam przycisk.
- Przełącznik złączonych przycisków (D-501), wspólna kontrolka
  `src/browser/view/controls/react-joined-switch.tsx`: pod obwódką fokusu leży
  pasek w roli `page`, bo bez niego jasna obwódka zlewa się z jasnym wypełnieniem
  przycisku w mocy, własnego albo sąsiedniego (D-42). Pod kursorem przycisk
  w mocy zostaje przy swoim wypełnieniu i napisie, bo `highlight` zostawiłby
  ciemny napis nieczytelny.
- `src/browser/view/controls/react-more-menu.tsx` — przycisk „⋯” z menu (D-501):
  kliknięcie poza otwartym menu zamyka je i działa tam, gdzie padło; menu stoi bez
  cienia, bo cień zepchnąłby tekst pod nim poniżej progu D-42. Powód odstępstwa:
  stan niesie menu, nie sam przycisk.
- `src/browser/view/controls/react-checkbox.tsx` — pole wyboru (D-44). Default —
  ramka w `control-border` wokół całego wiersza z etykietą, nie samego pola,
  etykieta w `text`, wypełnienie zaznaczonego pola w `selected` (wartość wybrana, nie działanie,
  więc nie `accent`), bez wypełnienia wiersza; objaśnienie pod wierszem
  w `text-secondary` w rozmiarze szczegółu. Hover — tło `highlight` na wierszu,
  a zablokowane pole go nie dostaje. Visible focus — obwódka na samym polu.
  Disabled — zaznaczenie zostaje widoczne w `text-disabled`, a objaśnienie
  w `text-secondary`. Powód odstępstwa: pole nie przyjmuje wpisu ani pozycji,
  a jego wartość niesie samo zaznaczenie, nie napis przycisku.
- `src/browser/view/controls/react-pick-cell.tsx`
  — komórka wyboru (D-44, D-288): wybrana wygląda jak przycisk wybrany w grupie,
  z ramką w `selected` i tekstem w `text-strong` (D-40); wyszarzona (stan
  disabled) ma powód w `text-secondary` (D-289), pod kursorem nie dostaje tła
  `highlight` i zostaje przy wypełnieniu swojego miejsca. Opis pod nazwą (D-486)
  łamie się między słowami, a w słowie tylko tam, gdzie samo słowo jest szersze
  od komórki. Powód wyszarzonej komórki należy do dostępnej nazwy przycisku.
- `src/browser/view/controls/react-button.tsx`
  — kafel rzeczy, `kind: "thing-tile"` (D-535): nazwa w `text-strong`, łamana
  między słowami. Powód odstępstwa: kafel przedmiotu nie niesie nazwy ani
  plakietki.
- `src/browser/view/controls/react-button.tsx`
  — przycisk objaśnienia, `kind: "explain"` (D-44, D-217), nie jest „plakietką”
  w znaczeniu plakietki przedmiotu, plakietek „teraz” i „potem” ani plakietki
  odkrycia, bo te nic nie otwierają.
- `src/browser/view/controls/react-button.tsx`
  — znak przy krawędzi pasa, `kind: "edge-sign"` (D-331): własne tło w `text-strong`,
  którego pod kursorem nie zmienia. Powód odstępstwa: jego strzałka i popiersie są
  ciemne i na tle `highlight` by znikły.
- `src/browser/view/controls/react-tutorial-step.tsx` i `src/browser/view/controls/react-tutorial-window.tsx`
  — krok i okno samouczka (D-501, D-482) rzucają cień, bo ekran pod nimi jest
  przyciemniony (D-42). Powód odstępstwa: krok i okno nie są przyciskiem ani
  polem.

Kontrolka stoi tu ze swoją ścieżką i powodem, gdy odstępuje od listy stanów
czymś więcej niż stanem, który jej nie dotyczy, a tego odstępstwa nie podaje
decyzja, niezmiennik, inna reguła ani test; powód, dla którego stan nie dotyczy,
może stać tylko na stronie wszystkich stanów. Reguła nie powtarza listy
kontrolek, którą trzyma kod. Przegląd porównuje stany każdej zmienionej
kontrolki z listą stanów, z jej odstępstwami i ze stroną wszystkich stanów.

### A fault of one screen is fixed in its component

- **Decision:** D-38
- **Invariant:** none
- **Good:** Za ciasny nagłówek ekranu przejścia poprawiony w regułach tego nagłówka innym stopniem skali odstępów.
- **Bad:** Wartość stopnia skali odstępów zmieniona w pliku tokenów, żeby zmieścił się nagłówek ekranu przejścia.

Token projektowy niesie znaczenie dla całego produktu. Zmiana wartości, która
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

Reguła `@font-face` w pliku tokenów `src/browser/tokens.css` ma tylko
deskryptory `font-family`, `src` i `font-weight`.

Źródło wartości ustalone z Mariuszem dla loop2:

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
  a którą agent wybrał, oglądając zbudowaną grę w prawdziwej przeglądarce — komentarz `Source:` niesie wybór agenta („the agent's choice”) z zadaniem, które go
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
zostawia mu tę wartość albo decyzja daje wybór wykonawcy zmiany, jak D-415, i nazywa ją w prośbie o scalenie; w każdym innym przypadku nazywa
brakującą albo zmienianą wartość w prośbie i jej nie wybiera. Prawdziwość wpisu
źródła ocenia przegląd zmiany pliku tokenów.

### The kitchen-sink page

- **Decision:** D-38 · D-44 · D-45 · D-222 · D-157 · D-269 · D-274 · D-276 · D-482 · D-486 · D-499 · D-500 · D-501 · D-503 · D-217 · D-130 · D-535
- **Invariant:** application-build-kitchen-sink
- **Good:** Strona zbudowana komendą `npm run kitchen-sink` i podawana tylko na komputerze dewelopera.
- **Bad:** Strona składa ręcznie stan gry i rysuje z niego mapę gry albo trafia do wyniku `npm run build`.

Strona wszystkich stanów to `src/browser/kitchen-sink/index.html` — kod
produktu, nie część tekstu styleguide'u. Poza tym, co mówi D-45, pokazuje
przycisk także jako główny i jako akcję sekcji (D-274), jako
zakładkę wybraną i niewybraną, także z licznikiem i z kropką (D-276), w `positive` (D-44,
D-39), przerywany (D-44), jako kafel przedmiotu, jako kafel rzeczy (w spoczynku, otwarty, z plakietką „nowe” i otwarty z nią) i jako przycisk objaśnienia
(D-44, D-503, D-217, D-535), każdy w swoich stanach, i jako zwijak zwinięty i otwarty (D-500), pasek
zakładek przewijany w bok (D-276), przełącznik ustawienia wyłączony (ustawienie
nie działa), włączony i nieaktywny (nie da się go użyć) (D-501), pole wyboru zaznaczone i niezaznaczone, z objaśnieniem i bez, oraz zablokowane w obu stanach (D-44), przełącznik
złączonych przycisków z każdym przyciskiem w mocy i nie w mocy, „⋯” z menu zamkniętym
i otwartym, z ostrzeżeniem i bez, i plakietkę przedmiotu z samą nazwą, z liczbą, ze słowami
zużycia i z napisem dłuższym niż wiersz przy 360 px (D-501), komórkę wyboru
także z opisem pod nazwą (D-486), przycisk niszczący
w spoczynku, pod kursorem, przy fokusie i wyłączony, gdy czeka na serwer
(D-44, D-402) — krok i okno samouczka (D-501, D-482)
z tekstem zmyślonym: w spoczynku, a przy pozostałych stanach
z powodem, dla którego nie dotyczą (reguła States of shared controls) — próbkę karty sekcji z nagłówkiem sekcji
i z nagłówkiem grupy wewnątrz niej (reguła Section headings, group headings and cards) — oraz
część menu „Konto” dla niepotwierdzonego adresu (D-157) z przyciskiem „Wyślij
ponownie” czekającym na serwer i ze zdaniem odmowy obok
przycisku (wszystko z wartościami zmyślonymi, bez stanu gry). Nowa wspólna kontrolka, nowy stan
albo nowa rola trafia na stronę w tej samej zmianie.

Poza katalogiem `src/browser/kitchen-sink/` strona
importuje tylko moduły, których używa gra; kod potrzebny tylko jej zostaje
w tym katalogu, w modułach obok jej modułu wejściowego, a nie w
`src/browser/view/`, gdzie trafiłby do wyniku `npm run build`.

### The drawings page

- **Decision:** D-600 · D-601 · D-45
- **Invariant:** application-build-drawings
- **Good:** Strona rysunków na górze z wyborem mapy i przełącznikiem passy, a pod nimi wiersze, które idą za wyborem mapy; każdy rysunek sceny z etykietą i obiema wielkościami jedna pod drugą, a tło w dwukrotnej wielkości tylko w układzie komputera; rysuje go kod sceny.
- **Bad:** Strona rysunków z ikoną lecącą po zbieraniu albo plakietką odkrycia; rysunek rekwizytu, który gra pokazuje, a strona go nie ma; rysunek na stronie narysowany osobnym kodem, który wygląda inaczej niż w grze.

Strona rysunków (`src/browser/drawings/`, D-600) pokazuje:

- na górze wybór mapy, przełącznik passy „0” albo „wymagana” i dwa wybory wspólne dla wszystkich postaci,
  za którymi idą ich wiersze: „Broń” i „Ubranie”;
- każdą komórkę z etykietą i obiema wielkościami naraz, jedna pod drugą; tło w dwukrotnej
  wielkości tylko w układzie komputera (od 1280 px), a poniżej w jednej, jak w scenie;
- rysunki sceny poza tłami w krajobrazie, świetle i pogodzie wybranej mapy; ruchoma
  pogoda rusza się pod nimi, a w tłach i pod ograniczeniem ruchu stoi. Powód: rysunek
  ocenia się w tym świetle, w którym pokazuje go gra (D-620);
- wiersz z jedną komórką może stać obok drugiego;
- lukę: komórkę tej samej wielkości z etykietą wariantu, nazwą tego, czego brakuje, i
  słowem, że brakuje; bez rysunku;
- na dole odnośnik do tekstu licencji three.js.

Na stronie nie ma podziękowań, bo żaden obrazek sceny ich nie wymaga (D-271), ani żadnych ikon.
Nie ma na niej ikon interfejsu, które scena wyświetla (lecącej ikony po zbieraniu,
plakietki odkrycia i plakietki nad głową), szronu, poświaty, drobinek światła ani
pełnego złota rozwiązanej mapy. Nie ma też nieruchomych obrazków krajobrazów. Powód: strona
pokazuje rysunki sceny, a ikony interfejsu mają własne wielkości i nie są rysunkami sceny.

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

### What a general rule holds

- **Decision:** D-931
- **Invariant:** none
- **Good:** Z reguły ogólnej znika zdanie o tym, w którym pliku stoi czas animacji, a zdanie, dla którego nie znaleziono innego miejsca, zostaje.
- **Bad:** Z reguły ogólnej znika zdanie o wszystkich ekranach, bo to samo mówi reguła w sekcji jednego ekranu, albo zdanie o odstępstwie kontrolki, które widać tylko w arkuszu stylów.

Zdanie reguły ogólnej wolno usunąć tylko w dwóch przypadkach:

- stoi gdzie indziej: w zdaniu wiążącym decyzji, w niezmienniku, w innej regule przewodnika albo w teście z `npm test`, który nie przechodzi, gdy ktoś je złamie. Tamto miejsce obejmuje co najmniej te same przypadki: reguła w sekcji jednego ekranu nie zastępuje zdania o wszystkich ekranach. Dla samego powodu, że stan nie dotyczy kontrolki, wystarcza strona wszystkich stanów (D-45);
- tylko spisuje stan kodu, na przykład w którym pliku stoi czas której animacji. Zdanie, wbrew któremu zmiana kodu byłaby błędem, jest wymaganiem i zostaje.

Sam kod, arkusz stylów ani komentarz nie są takim innym miejscem, więc odstępstwo kontrolki od listy stanów, które widać tylko w kodzie, zostaje ze ścieżką i powodem. Zdanie, dla którego miejsca nie znaleziono, zostaje.

Do reguł ogólnych wolno dopisać tylko wymaganie, które nie stoi jeszcze w żadnym z tych miejsc i nie spisuje stanu kodu. Reguła z listy ekranu, którą dostaje drugi ekran, dalej przechodzi do reguł ogólnych (reguła Sections of screens).

Długość całego przewodnika ogranicza D-931.

### A stylesheet of its own for each screen and each shared part

- **Decision:** D-421 · D-408 · D-28 · D-282 · D-396 · D-600
- **Invariant:** none
- **Good:** Nowy ekran z plikiem `.css` leżącym wprost w `src/browser/` i z własnym `<link>` w `src/browser/index.html`; reguły części, której używają dwa ekrany, w pliku tej części, a nie w arkuszu jednego z nich.
- **Bad:** Reguły nowego ekranu dopisane na końcu `src/browser/styles.css` albo do arkusza innego ekranu; arkusz ekranu w podkatalogu `src/browser/` poza arkuszami stron pomocniczych `src/browser/kitchen-sink/` i `src/browser/drawings/` (D-600); strona wszystkich stanów z `<link>` do arkusza ekranu.

Każdy ekran i każda część, której używa kilka ekranów, ma własny arkusz: plik
`.css` leżący wprost w `src/browser/` i własny znacznik `<link>`
w `src/browser/index.html`, po `/styles.css` (D-421). Plik zaczyna się
komentarzem, który mówi, co zawiera. Reguły ekranu piszesz w arkuszu tego
ekranu, nigdy w `src/browser/styles.css` ani w arkuszu innego ekranu; gdy tej
samej reguły potrzebują dwa ekrany, część wspólna dostaje własny plik, żaden
ekran nie czyta arkusza drugiego.

Strona rysunków (D-600) ma własny arkusz `src/browser/drawings/drawings.css`,
leżący obok swojej strony, a nie w `src/browser/`. Strona czyta go po
`src/browser/tokens.css` i `src/browser/styles.css`; jej
`src/browser/drawings/index.html` linkuje te trzy i nic więcej.

`src/browser/styles.css` trzyma to, co wspólne, jak wylicza D-421; wygląd
wspólnej kontrolki stoi tylko tam (D-265). Przy regule, która stoi tam dlatego,
że potrzebują jej elementy kilku ekranów, komentarz mówi, że stoi tam z tego
powodu.

Dwie kolumny strony mapy, lewa z „Cel”, „Teren”, „Co tu jest” i „Odbiera”
i prawa z kartą „Wyślij na wyprawę”, wraz z ich układem telefonu stoją
w arkuszu ekranu, `src/browser/maps-screen.css`, nie w `src/browser/styles.css`
(reguła The screen Mapy, D-282, D-396).

### Two layouts and one threshold between them

- **Decision:** D-396 · D-280 · D-282 · D-421 · D-43 · D-349 · D-311 · D-276
- **Invariant:** none
- **Good:** Reguły układu telefonu ekranu Programy w bloku `@media (width < 1280px)` w arkuszu tego ekranu, z komentarzem „D-396”, po regułach układu komputera, które ten blok zmienia; ekran przejścia w układzie telefonu w jednej kolumnie — nagłówek, scena i wiersz ciała, a pod nimi zakładki „Program”, „Kronika”, „Plecak” i „Teren” z jedną treścią naraz.
- **Bad:** `@media screen and (width < 1280px)`; `@media (max-width: 720px)` albo `@media (min-width: 1074px)` jako osobny wygląd; osobny układ dla okna węższego niż 1280 px, a szerszego niż telefon; reguła układu komputera przepisana tak, żeby pasowała do telefonu; obszar strony 360 px wpisany w arkusz; ekran z dwiema kolumnami obok siebie w układzie telefonu.

Obszar strony, o którym mówi D-396, podają `innerWidth` i
`document.documentElement.clientWidth`.

Jak układ telefonu się zapisuje:

- Reguły układu telefonu stoją w blokach `@media (width < 1280px)`, w składni zakresu i z liczbą z
  D-396 zapisaną tak, jak stoi. Blok stoi w arkuszu, do którego należy element (reguła A stylesheet
  of its own for each screen and each shared part, D-421). Każdy blok ma komentarz, który
  nazywa D-396, i stoi po regułach układu komputera, które zmienia; reguł układu komputera blok
  nie dotyka.
- Blok nie ma typu nośnika: `@media (width < 1280px)`, nigdy `@media screen and (width < 1280px)`.
  Powód: jsdom, w którym działają testy, stosuje blok `@media` tylko wtedy, gdy jego lista zawiera
  słowo `screen`, więc blok ze słowem `screen` obowiązywałby w testach przy każdej szerokości.
- Próg 1280 px stoi w każdej regule `@media`, a jego źródłem jest komentarz D-396 przy niej i ta
  reguła. Nie ma na niego tokenu: CSS nie czyta własności niestandardowej w warunku `@media`.
  Obszaru 360 px nie ma w żadnym arkuszu gry; ma go tylko pudełko próbki plakietki przedmiotu
  na stronie wszystkich stanów (`src/browser/kitchen-sink/kitchen-sink.css`), które pokazuje ją
  przy szerokości obszaru telefonu.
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

- Boczny odstęp strony w układzie telefonu to 8 px z każdej strony; na nim stoi rachunek
  rozmiaru sceny (D-349).
- Tekst ma te same rozmiary w obu układach: treść, nagłówek sekcji, nazwy, napisy drobne
  i tytuł ekranu, który ma 24 px także w układzie telefonu.
- Obszary ekranu stoją w jednej kolumnie, jeden pod drugim (D-282): ekran przejścia — nagłówek,
  scena i wiersz ciała, a pod nimi zakładki „Program”, „Kronika”, „Plecak” i „Teren” z jedną treścią
  naraz (D-311, D-276, D-1420); inny ekran, na przykład Mapy albo Postać — w kolejności, w jakiej obszary stoją w układzie komputera, od
  lewej do prawej; zakładka „Wyposażenie” ekranu Postać, której dwie kolumny stoją w układzie
  komputera obok siebie, ma w układzie telefonu jedną kolumnę: ludzik z kafelkami pierwszy, a pod nim to,
  co stoi w drugiej kolumnie (D-282).

Przegląd zmiany ekranu czyta, czy zmiana ma reguły obu układów, czy blok układu telefonu stoi tak,
jak tu napisano, i czy żadna reguła układu komputera nie została dotknięta bez powodu.

### Nothing scrolls to the side in the phone layout, and no text crosses its frame

- **Decision:** D-396 · D-276 · D-280 · D-349 · D-389 · D-1690 · D-1691 · D-331 · D-600 · D-1595
- **Invariant:** none
- **Good:** Tabela odkrytych kafelków i lista kont ułożone tak, że mieszczą się w szerokości ramki przy obszarze strony 360 px: tekst zawija się w swojej kolumnie albo kolumny stają jedna pod drugą; napis komórki wyboru czynności łamie się w komórce; obraz obozu w Siedzibie w tej wielkości, która mieści się w szerokości strony, ze zbliżeniem pod nim; polana pasa obozu w oknie samouczka przycięta po bokach ramką pasa, która niczego nie przewija; pasek zakładek szerszy od swojej ramki, przewijany w niej w bok, gdy strona się nie przewija; pas krainy na ekranie Mapy z większą liczbą kółek, niż mieści jego ramka, przewijany w niej przeciągnięciem, gdy strona się nie przewija; świat podróży przesuwany palcem w swojej ramce w każdą stronę.
- **Bad:** Ramka, w której tabelę przeciąga się palcem w bok; napis wychodzący poza ramkę komórki albo przycisku; ekran szerszy od okna, który przewija stronę w bok; ramka z paskiem przewijania w poziomie, dodanym po to, żeby za szeroka treść się zmieściła; pas krainy, który zamiast przewijać się w swojej ramce rozszerza stronę.

Tabela albo lista, która w układzie komputera ma kolumny obok siebie, w układzie telefonu układa
się tak, żeby zmieścić się w szerokości swojej ramki — zawija tekst albo przestawia kolumny — nie
dostaje przewijania (D-396). Powód: gracz, który przeciąga palcem tabelę w bok, przewija w bok, a
gry granej na telefonie od początku do końca bez przewijania w bok to wyklucza. Przycięcie obrazka
ramką — boki sceny, boki polany pasa obozu w oknie samouczka — nie jest przewijaniem, o ile niczego, z czym gracz
działa, nie chowa (D-349, D-389).

Żaden napis nie wychodzi poza ramkę, w której stoi.

Strona rysunków (`src/browser/drawings/`, D-600) nie należy do ekranów gry, o których mówi D-396:
wiersz komórek, który jest na niej szerszy niż strona, przewija się w bok w sobie, a strona nigdy.
Dotyczy to tylko tej strony, nie innego ekranu ani części.

Sprawdza to pomiar z `.claude/skills/loop2-play/SKILL.md`: przy obszarze strony 360 px
`scrollsToTheSide` mówi `false`, a listy `framesThatScrollToTheSide` i `textOverItsFrame` są puste.
Pasek zakładek, który przewija się w bok, pas krainy na ekranie Mapy i ramka świata podróży
(`journey-world-frame`, D-1595) mogą stać na pierwszej z tych list, bo są wyjątkami D-396.
Przegląd zmiany czyta ten pomiar w stanach zmienionego ekranu innych niż stan, w którym czytają go
stałe testy z `tests/browser/` (D-691).

### Everything is done by touch, and every control holds the touch target

- **Decision:** D-396 · D-1691 · D-44 · D-19 · D-288 · D-306 · D-296 · D-43 · D-47 · D-500
- **Invariant:** none
- **Good:** Reguła przeniesiona przeciągnięciem całego wiersza myszą albo, na ekranie dotykowym, po przytrzymaniu palca; zaznaczenie wiersza tabeli odkrytych kafelków dotknięciem kafelka obok zaznaczenia najechaniem; przycisk niszczący w `danger` już w spoczynku; `min-height: var(--touch-target-min)` w bloku `@media (width < 1280px)` reguły wiersza listy, który jest odnośnikiem.
- **Bad:** Czynność, którą da się zrobić tylko przeciągnięciem myszą albo tylko po najechaniu kursorem; przycisk niższy albo węższy niż `--touch-target-min` w układzie telefonu; zwijak 40 px w nagłówku grupy reguł bez własnego pola 48 × 48 px; `min-height: 48px` wpisane zamiast tokenu; kontrolka bez swojego celu dotyku tylko dlatego, że jej reguła stoi w arkuszu ekranu, a nie we wspólnym.

Najechanie albo przeciągnięcie wolno zostawić w układzie komputera jako dodatek do drogi dotykiem
(D-396).

Kolor albo wygląd, który pojawia się dopiero pod kursorem, nie niesie żadnej wiedzy, bez której
gracz telefonu nie może działać: to, co gracz ma wiedzieć przed dotknięciem, stoi w spoczynku, jak
tekst przycisku niszczącego w `danger` (D-44).

Wartość tokenu `--touch-target-min` w pliku tokenów pochodzi ze
źródła zapisanego w fakcie środowiska `android-touch-target-size`: wskazówek Androida o dostępności,
w których dp czytamy jako piksel strony, czyli jednostkę, w której liczy się obszar strony. Źródło
zwalnia z minimum wejście precyzyjne, mysz i gładzik, więc minimum dotyczy układu telefonu.

- Minimum czyta `var(--touch-target-min)` w `min-width` i `min-height`, nigdy liczby wpisanej do
  arkusza (reguła No value in place of a design token). Rośnie pole dotyku, nie tekst: tekst stoi
  w środku celu, a linia bieżącej pozycji paska zostaje przy tekście.
- Zwijak, narysowany na 40 px, trzyma cel 48 × 48 px wierszem, w którym stoi, bo cały
  wiersz zwija jak on, a w nagłówku grupy reguł i w wierszu reguły z funkcją, gdzie
  kliknięcie w inne miejsce nie zwija, własnym polem 48 × 48 px wokół kwadratu
  (D-396, D-500, D-1147).
- Kontrolka, której reguła stoi w arkuszu ekranu albo części, trzyma minimum tak samo jak wspólna:
  ekran dokłada je w swoim bloku `@media (width < 1280px)`. Wspólne kontrolki i kontrolki,
  których reguły stoją w `src/browser/styles.css`, trzyma jeden blok tego pliku.
- Odnośnik wewnątrz toczącego się zdania zachowuje wielkość swojego tekstu, a odnośnik, który sam
  jest kontrolką — cały wiersz nawigacji, pozycja menu, odnośnik stojący osobno jako cel podobny do
  przycisku — trzyma minimum (D-396). To pierwszy z dwóch wyjątków od minimum: D-47 liczy każdy
  odnośnik jako kontrolkę, a cel wysoki na 48 px rozerwałby linię tekstu.
- Drugim wyjątkiem jest kontrolka nad postacią na obrazie obozu w Siedzibie (D-396, D-1691).
- Wiersz, który otwiera się dotknięciem, otwiera się dotknięciem w dowolnym miejscu poza
  swoimi przyciskami, a przyciski nie sięgają nad jego środek (D-306, D-296). Wyjątkiem jest pole
  dotyku znaku „!” wiersza reguły: stoi po prawej obok zdania, gdzie żaden tekst nie jest dotykany
  (D-305). Nagłówek grupy ma tylko zwijak i, gdy grupa jest zwinięta, ten znak, więc chybione
  dotknięcie niczego nie przesuwa ani nie usuwa (D-288).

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
  rozdzielczości ekranu 1280 × 720 px, bo obszar strony jest wtedy mniejszy;
  strony mapy,
  której karta „Wyślij na wyprawę” stoi przytrzymana w oknie, nie sprawdza test układu, tylko agent w tym
  oknie, przy karcie z kilkoma postaciami i rozwiniętym wynikiem oceny, także na mapie o krótkiej
  lewej kolumnie (reguła The screen Mapy);
- układ telefonu w Chromium przy obszarze strony szerokim na 360 px, w oknie wyższym niż szerokie,
  z obsługą dotyku; czynność robi się dotknięciem (`tap`), nie kliknięciem myszy, bo reguła, która
  czeka na dotyk, kliknięcia myszy nie widzi; do tego pomiar tego, że nic nie przewija się w bok poza
  wyjątkami reguły Nothing scrolls to the side in the phone layout, and no text crosses its frame,
  że żaden napis nie przekracza swojej ramki i że żadna kontrolka nie jest mniejsza niż minimum celu dotyku;
- inny obszar strony, gdy usterkę widać przy nim, jak 1100 px, i powrót do 1280 × 720 px przez
  zamknięcie sesji i otwarcie zwykłej, bo samo `resize` zostawia dotyk sesji;
- Firefox i Edge sprawdza się ręcznie, w prawdziwej przeglądarce, w osobnej sesji (D-396), a
  Chrome na telefonie z Androidem — gdy ktoś na nim zagra; agent sprawdza układ telefonu w
  Chromium przy wielkości telefonu, więc usterka widoczna tylko na prawdziwym telefonie może
  przejść.

Zrzut, który dostaje człowiek, powstaje według sekcji „Show a screenshot to the human” tego
skilla.

### Main button, secondary action and tab

- **Decision:** D-274 · D-275 · D-276 · D-277 · D-287 · D-311 · D-280 · D-281 · D-44 · D-39 · D-243 · D-329 · D-447 · D-499 · D-500 · D-501 · D-265 · D-396 · D-330 · D-27 · D-130 · D-288 · D-304 · D-416 · D-515 · D-502
- **Invariant:** none
- **Good:** „Zaloguj się” pod formularzem wypełniony `accent` z tekstem w `on-accent`; „Wybierz mapę →” w karcie nagłówka ekranu Postać w tym samym wyglądzie, 52 px wysokie z tekstem 17 px, a na karcie postaci w obozie w Siedzibie w tym samym wyglądzie w wysokości zwykłego przycisku; „Podejrzyj wyprawę” na karcie postaci w przejściu ręcznym zwykłym przyciskiem; „Kup” z tekstem i ramką w `accent`; „Wejdź jako Ala →” w karcie „Wyślij na wyprawę” przyciskiem głównym, a „Oceń na 12 ziarnach” i „Puść w pętlę” pod nim akcjami sekcji; „Restart” zwykłym przyciskiem; „Wróć do logowania” pod formularzem „Nie pamiętam hasła” zrobione wspólną akcją poboczną, a „Wyloguj” w menu „Konto” — zwykłym wspólnym przyciskiem; „Odbierz” przy wierszu raportu w Siedzibie przyciskiem w `positive`; „← Ala” na początku nagłówka ekranu przejścia jako odnośnik do `#/postac/1` w `text-strong`, bez podkreślenia, pod kursorem na `highlight`.
- **Bad:** „Usuń regułę” narysowane jako podkreślony tekst albo formularz z dwoma przyciskami głównymi; „Kup” wypełniony `accent`; „Oceń na 12 ziarnach” albo „Puść w pętlę” w głównym wyglądzie; „Wejdź” przy każdej postaci karty; „Pauza” wysoka na 52 px; mały przycisk na ekranie Siedziby; „Wybierz mapę →” na karcie postaci w Siedzibie zwykłym przyciskiem albo akcją sekcji, a „Podejrzyj wyprawę” w wyglądzie przycisku głównego; „← Ala” w nagłówku ekranu przejścia jako przycisk albo w ramce wspólnego przycisku.

Kto bierze który poziom z D-274:

- Przycisk wysyłający formularz bierze główny wygląd z samego wysyłania
  (`<ReactButton submit>`), więc ekran nie daje mu rodzaju ani klasy; pozostałym
  przyciskom głównym daje go rodzaj `main` wspólnego przycisku
  (`<ReactButton kind="main">`, klasa `main`). „Zapisz” pytania „Zapisać,
  odrzucić, wrócić?” zostaje zwykłym przyciskiem: to pytanie, nie formularz.
- „Puść w pętlę” jest akcją sekcji, także jako „Puść mimo to” po pierwszym
  kliknięciu (D-243).
- Jeden przycisk główny jest większy: ten, który stoi sam w karcie służącej temu,
  by wysłać gracza dalej — karta nagłówka ekranu Postać z „Wybierz mapę →” i karta
  „Wyślij na wyprawę” strony mapy — ma 52 px wysokości i tekst 17 px, w obu
  układach. Żaden inny przycisk główny nie dostaje większego rozmiaru: ani „Wybierz
  mapę →” na karcie postaci w Siedzibie, ani „Wejdź →” w pasku przypiętym do dołu
  ekranu, ani „Pauza” albo „Wznów”, ani przycisk edycji reguły, kroku albo okna
  samouczka czy formularza.
- Przycisk w `positive` (`kind: "positive"`) to tylko „Odbierz” przy wierszu
  raportu z nieobecności w Siedzibie (D-44, D-39, D-246).

Wysokości w układzie komputera — każda wspólna kontrolka ma wysokość i odstępy,
które rysuje makieta miejsca, w którym stoi:

- zwykły przycisk i pole mają 40 px, także „Gotowe” edycji reguły, „Pauza”
  i „Restart”; boczny odstęp tekstu przycisku jest większy na ekranach Siedziba,
  Postać i Mapy niż na ekranie przejścia, w jego kolumnie programu i w Wiedzy;
- mały przycisk ma 32 px, tekst 13 px i mniejszy odstęp i stoi tylko w kolumnie
  programu ekranu przejścia i w edytorze programu na ekranie Programy, z edycją
  reguły i grupy, także jako przycisk główny i akcja sekcji tam, oraz jako
  „Powiększ” w wierszu nagłówka „Rysunek mapy”, a w podróży „Okolica” (D-1100);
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
Inne rozmiary mają zwijak, 40 px (jego cel dotyku: reguła Everything is done by
touch), i większy przycisk główny, swoje 52 px. Zakładki dzielą tam pasek na równe
części, bo makiety rysują dwie zakładki na połówki; ich boczny odstęp jest
odstępem z makiety ekranu: 2 px na Siedzibie
i ekranie przejścia, 4 px na ekranie Postać, a na karcie logowania taki jak
w układzie komputera, 16 px.

Odnośnik w nagłówku:

- „← {imię postaci}” na początku nagłówka ekranu przejścia (D-280, D-311) jest
  odnośnikiem do ekranu Postać tej postaci, nie przyciskiem: ma adres (D-281),
  jak pozycja paska menu. Stoi w miejscu samego imienia i wygląda jak imię:
  w nagłówku drugiego stopnia, w `text-strong` (rola nazwy, D-40), w rozmiarze
  `--font-size-heading` i wadze `--font-weight-emphasis`, bez podkreślenia i bez
  ramki, strzałka w tym samym kolorze co imię; pod kursorem tło `highlight`,
  a rola tekstu zostaje; fokus rysuje reguła Visible focus bez dodatku (D-47).

### A line at a text takes the colour of that text

- **Decision:** D-279 · D-39 · D-40 · D-274 · D-499 · D-149 · D-510 · D-331 · D-288 · D-1208 · D-1221
- **Invariant:** none
- **Good:** Ramka akcji sekcji w `currentColor` obok jej tekstu w `accent`; belka zdania po prośbie o odnośnik w kolorze tego zdania.
- **Bad:** Belka zdania po prośbie o odnośnik w `text-secondary` obok zdania w `text` albo ramka akcji sekcji w `control-border` obok tekstu w `accent`; linia wybranej zakładki w `selected`.

Ramka albo belka przy tekście bierze kolor tego tekstu (D-279), w stylach
`currentColor` albo tę samą rolę co tekst, także ramka wciśniętego przycisku
głównego i linia upuszczenia reguły przy napisie „tu wyląduje”. Taką ramką ani
belką nie są belka po lewej nagłówka sekcji ani ramka bloku, który leży nad
ekranem, jak ramka kroku i okna samouczka: obejmuje blok, a nie tekst w nim,
i stoi w `accent` (D-499, D-40). Nie jest nią też ramka kółka mapy (D-331,
D-149) ani karty „Wyślij na wyprawę” (D-329): obejmuje kółko albo kartę, nie
tekst obok, ani ramka i linia przy tym, co gracz właśnie zmienił w programie
(D-1221). Nie jest nią także przerywane podkreślenie miejsca do wyboru
w `variable-place` (D-1208): mówi, że tę rzecz albo liczbę można zrobić
zmienną, więc ma swoją rolę, nie kolor tekstu pod sobą. Przegląd zmiany czyta
kolor każdej takiej ramki i belki wobec tekstu, przy którym stoi.

### Bars of the game

- **Decision:** D-513
- **Invariant:** none
- **Good:** Paski kart wiersza ciała w `calc(var(--bar-width) * 3)` z promieniem połowy tej grubości.
- **Bad:** Pasek „Na co poszedł czas” wysoki na `--space-s`; pasek najdłuższej passy w klasie innej niż pasek wymagania w nagłówku.

Grubość paska gry to `calc(var(--bar-width) * n)`. Końce, poza paskiem czasu, zaokrągla promień połowy grubości; u paska wprawy drzewa jest to token `--radius-tree-bar`, 3 px, który zmiany `--bar-width` nie rusza. Powód: jeden token trzyma stosunki pasków (D-513).

### A name typed by the player breaks in its row

- **Decision:** none
- **Invariant:** none
- **Good:** Imię postaci z samych liter, dłuższe od karty postaci w Siedzibie, łamie się w tej karcie i nie wychodzi poza nią; tak samo imię jako nagłówek karty nagłówka ekranu Postać, nazwa programu na liście Programy i adres konta w menu „Konto”.
- **Bad:** Długie imię bez spacji wypycha wiersz poza obszar ekranu albo jest ucięte, albo przewijane tylko dlatego, że nie ma w nim spacji.

Tekst, który wpisał gracz, taki jak imię postaci, nazwa albo adres konta, może
nie mieć spacji, więc każdy wiersz, który go pokazuje, także nowy, łamie go
w swoim obrębie, a nie przepuszcza poza siebie, nie ucina i nie przewija.
Powód: wpis bez spacji nie łamie się sam.

Dotyczy to także zdania, które taką nazwę albo taki adres wymienia. Wyjątek:
lista wyboru (`select`) nie łamie nazwy, tylko ją ucina, bo natywne pole wyboru
nie łamie tekstu. Lista nie jest szersza od wiersza, w którym stoi, a wiersz
z listą nie jest szerszy od swojej kolumny: w kolumnie flex, która nie
rozciąga swoich elementów, wiersz dostaje `max-width: 100%`. Nazwa wybranej
pozycji, dłuższa od listy, kończy się wielokropkiem, a pełna nazwa stoi
w rozwiniętych opcjach.

### A number stays with its unit or noun

- **Decision:** none
- **Invariant:** none
- **Good:** none
- **Bad:** none

Liczbę łączy z jednostką albo rzeczownikiem spacja nierozdzielająca, w każdym
napisie widoku. Powód: wąska kolumna nie rozdziela wtedy liczby i jej jednostki
na dwie linie.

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
czyli klawiatura przeniosła fokus: wtedy dostaje `focusVisible: true` (wyjątek: reguła
Visible focus). Gdy przycisk naciśnięty klawiszem zniknął razem z poprzednim ekranem,
jak „Wejdź” na ekranie Mapy, fokus stoi już na stronie, więc ekran otwarty klawiszem
też nie pokazuje obwódki. Powód: fokus przeniesiony ze skryptu po przeładowaniu albo po
kliknięciu przeglądarka liczy za widoczny.

### The menu bar stays in sight when the screen of a map run opens

- **Decision:** none
- **Invariant:** none
- **Good:** Po „Wejdź jako {imię} →” albo „Wejdź →” na stronie mapy i po „Wróć do przejścia” na pasku menu ekran przejścia otwiera się z paskiem menu w polu widzenia, a fokus klawiatury stoi na tym ekranie.
- **Bad:** Fokus przeniesiony na ekran przejścia przewija stronę, tak że pasek menu wychodzi nad górną krawędź okna.

Gdy otwiera się ekran przejścia, pasek menu stoi w polu widzenia: przeniesienie
fokusu klawiatury na ten ekran nie przewija strony. Powód: pasek menu jest drogą do innych ekranów.

### Menu bar, the menu „Konto” and the list of programs

- **Decision:** D-280 · D-330 · D-329 · D-281 · D-277 · D-276 · D-275 · D-285 · D-157 · D-97 · D-208 · D-262 · D-44 · D-40 · D-39 · D-43 · D-47 · D-410 · D-411 · D-396 · D-482 · D-42 · D-279 · D-499 · D-1472
- **Invariant:** none
- **Good:** none
- **Bad:** Pozycja paska zaznaczona zielenią albo tłem; rozwinięte menu „Konto” z cieniem.

Treść pod paskiem menu ma najwyżej 1344 px szerokości, a tam, gdzie okno
pomniejszone o boczny odstęp strony jest węższe, tyle, w układzie komputera
i w układzie telefonu (D-280, D-396).

Pasek:

- po lewej stoi nazwa gry w `text-strong` (rola nazwy, D-40);
- w układzie telefonu nazwa, pozycje i „Konto” stoją w jednej linii, gdy się w niej mieszczą;
  gdy się nie mieszczą, nazwa i „Konto” stoją w pierwszej linii, „Konto” przy prawej krawędzi,
  a pozycje pod nimi, tak że „Konto” przy 360 px nie stoi w osobnej linii (D-396);
- w układzie telefonu każdy powrót, „Wróć do przejścia” i „Wróć do podróży”,
  zajmuje wśród pozycji osobny wiersz, więc pasek z powrotem układa się jak ten,
  który nie mieści się w jednej linii (D-1472);
- odnośnik podróży, która czeka na gracza („Podróż: … →”), nie stoi wśród pozycji,
  tylko w obu układach w osobnym wierszu pod paskiem, na tle `page`, wysokim na
  `--touch-target-min`: na komputerze od lewej, na telefonie pośrodku. Tekst ma
  w `discovery` po odkryciu, w `positive` po powrocie i w `danger` po śmierci. Wiersz
  trzyma się góry okna przy przewijaniu, a wszystko inne, co się jej trzyma, staje pod
  nim o `--journey-sign-cover` (D-1472). Powód: pasek odjeżdża ze stroną, a gracz ma
  widzieć, że podróż czeka;
- pozycja jest narysowana jak zakładka (D-276, D-277), bez ramki: pozycja
  miejsca, w którym jest gracz, ma tekst w `text-strong` i linię u dołu
  w `accent` o grubości `--bar-width`, każda inna — tekst w `text-secondary`;
  pod kursorem tło `highlight`, a rola tekstu zostaje;
- pasek nie ma pozycji nieaktywnych (D-280), więc stan disabled nie dotyczy
  pozycji; error, empty i loading też nie, bo pozycja nie ma wpisu, listy
  i nie czeka na serwer.

Menu „Konto”:

- „Konto” jest wspólnym zwykłym przyciskiem (D-44): ani głównym wyglądem, ani
  akcją poboczną, ani zakładką;
- otwarte menu stoi pod „Konto” jako blok na tle `panel` z tekstem w `text`,
  w ramce w `accent` (D-40) o promieniu 8 px i bez cienia: kliknięcie poza menu
  zamyka je i działa tam, gdzie padło, więc tekst pod menu zostaje pod ręką,
  a cień przyciemniłby go poniżej progu D-42; od ekranu odróżnia je bursztynowa
  ramka;
- „Pokaż podpowiedzi od nowa” jest u każdego konta wspólnym zwykłym przyciskiem,
  jak „Wyloguj” (D-44);
- odnośnik „Panel właściciela” w menu konta z rolą właściciela ma tekst
  w `text`, a pod kursorem tło `highlight`, jak odnośnik na liście programów;
- zdanie o wyniku wysyłania w zamkniętym menu nie ma znaku na pasku (D-157).

Lista programów na ekranie Programy: pozycja jest odnośnikiem do programu
(D-281); wybrana ma tekst w `text-strong` i belkę w `accent` o grubości
`--bar-width` po lewej, każda inna — tekst w `text`; pod kursorem tło
`highlight` (D-40, D-279, D-499). Przegląd zmiany czyta pozycje paska, menu i listy
wobec tej reguły i wobec strony wszystkich stanów.

### A block over the screen closes where the click lands

- **Decision:** D-503 · D-217 · D-27 · D-285 · D-499 · D-40 · D-396 · D-416 · D-1100 · D-1130
- **Invariant:** none
- **Good:** none
- **Bad:** Kliknięcie poza otwartym blokiem, które tylko go zamyka, tak że gracz klika drugi raz.

Blok, który leży nad ekranem bez warstwy pod sobą — menu „Konto” (reguła Menu bar, the menu „Konto” and the list of programs), objaśnienie plakietki wskrzeszeń w obu układach, okienko szczegółów przedmiotu oraz okna „Autorzy grafiki”, dużej mapy i całego świata podróży w układzie komputera — zamyka kliknięcie albo dotknięcie poza nim, a to kliknięcie albo dotknięcie działa tam, gdzie trafiło: kliknięcie innego kafla od razu pokazuje jego szczegóły, kliknięcie zakładki ją przełącza, kliknięcie karty postaci otwiera ekran Postać. Powód: gracz nie powtarza kliknięcia, żeby zrobić to, w co trafił.

Każde nasłuchiwanie kliknięcia poza blokiem albo menu pyta `onHint` z `src/browser/view/controls/tutorial-reach.ts`, czy naciśnięcie padło na krok albo okienko samouczka (D-1130).

Zamknięty drugim kliknięciem tego, co go otworzyło, klawiszem Escape albo „✕”, blok oddaje fokus temu, co go otworzyło (reguła Focus does not fall to the page).

„✕” bloku nad ekranem nie leży na tekście, który się pod nim przewija: to, co dzieli z nim wiersz, stoi w miejscu razem z nim, a przewija się tylko to, co niżej. Powód: zasłoniętego końca wiersza, jak adresu licencji w „Autorzy grafiki”, nie da się przeczytać ani dotknąć.

Arkusz od dołu w układzie telefonu — szczegóły przedmiotu, „Autorzy grafiki” i karta rzeczy Wiedzy — ma pod sobą niewidoczną warstwę na cały widoczny ekran, także pasek menu, która bierze dotknięcie poza arkuszem, też drugie dotknięcie otwartego kafla, i tylko go zamyka. Powód: arkusz nie przyciemnia ekranu, a menu „Konto” (D-285) ma inną zasadę. Wysuwa się tylko w `@media (prefers-reduced-motion: no-preference)`, inaczej staje od razu; ma najwyżej 80 % wysokości okna, treść przewija się w nim, a uchwyt i „✕” stoją na miejscu. Powód: ruchu nie chce ten, kto go ograniczył, a wyższy arkusz chowałby „✕”.

Przewinięcie strony zamyka arkusz, chyba że fokus stoi w jego polu tekstowym albo liczbowym albo stronę przewija podpowiedź samouczka. Powód: klawiatura ekranowa telefonu może przewinąć stronę, a zamknięty arkusz zabrałby pole, w które gracz pisze; podpowiedź przewija stronę sama, bez ruchu gracza.

### Section headings, group headings and cards

- **Decision:** D-499 · D-40 · D-43 · D-180 · D-27 · D-500 · D-276 · D-287 · D-325 · D-327 · D-329 · D-331 · D-311 · D-288 · D-93
- **Invariant:** none
- **Good:** Nagłówek krainy „Las” z belką w `accent`, obok niego „2 z 5 rozwiązanych” w `text-secondary`, nad jej pasem w własnej ramce.
- **Bad:** Nagłówek grupy z belką albo we własnej karcie; karta w karcie, jak „Teren” obramowany wewnątrz karty „Cel”; pas krainy w karcie, która obejmuje jeszcze jego własną ramkę; „Program” w karcie „Wyślij na wyprawę” z belką jak nagłówek sekcji.

Ekran dzieli się na sekcje, a sekcja bywa podzielona na grupy. Nagłówek
sekcji, nagłówek grupy i tytuł wyglądają inaczej:

- Nagłówek sekcji stoi w rozmiarze nagłówka sekcji, 18 px, w `text-strong`,
  z belką w `accent` po lewej o szerokości 4 px (D-499). Licznik obok nagłówka
  sekcji, jak „2 z 5 rozwiązanych” przy krainie, stoi w `text-secondary`.
  Sekcja, która stoi w zakładce — „Drużyna” i „Skrzynka” Siedziby,
  „Wyposażenie” i „Umiejętności” ekranu Postać — nagłówka sekcji nie ma: jej
  nagłówkiem jest nazwa zakładki (D-276, D-287).
- Nagłówek grupy wewnątrz sekcji stoi w `text-strong` w rozmiarze treści
  (`--font-size-body`), bez belki i bez karty, a jego licznik, jak „· 18”,
  w `text-secondary`. Nagłówkami grup są „od poziomu {n}” przy gałęzi ekranu Wiedza, grupy zasobów w „Co daje”
  na ekranie Mapy (D-325), „od poziomu {n}” nad
  rzędem gałęzi na ekranie Postać oraz „Zabierz” i „Wynieś” planu wyprawy; tak samo wygląda napis
  „Koniec przejścia” nad tytułem okna końca przejścia. „sprawdzany od góry — …” nad
  listą reguł jest dopiskiem, nie nagłówkiem sekcji ani grupy.
- Tytuł ekranu („Siedziba”, „Wiedza”, „Mapy”, „Panel właściciela”, imię na ekranie
  Postać), nazwa mapy na górze strony mapy, nazwa programu w edytorze, nagłówek
  formularza karty logowania i tytuł okna końca przejścia to tytuły, nie
  nagłówki sekcji: stoją w rozmiarze tytułu ekranu, 24 px, bez belki.

Każda sekcja stoi jako karta: blok na tle `panel` z cienką ramką w `divider`
i rogiem zaokrąglonym o promieniu 4 px, z nagłówkiem sekcji u góry, rysowany wspólną klasą `card`
ze `src/browser/styles.css`, nigdy kopią jej wyglądu w arkuszu ekranu.
Kartami są też sekcje ekranów, których makiety nie rysują: karty logowania,
listy kont i Programów. Region w zakładce „Krainy” ma
nagłówek, licznik i pasek nad pasem, który ma własną cienką ramkę w `divider`,
więc nie dostaje karty. Sekcja, która leży już w bloku na `panel` —
sekcje okna końca przejścia — dostaje tylko nagłówek, bez karty w karcie. Na ekranie Postać kartą jest tylko karta nagłówka
postaci, a treść wybranej zakładki stoi wprost pod paskiem zakładek, na tle
strony, bez karty; żaden blok nie obejmuje jej razem z paskiem zakładek. Karty obramowują części ekranu i ich nie przestawiają. Przegląd zmiany
ekranu czyta jego nagłówki i bloki wobec tej reguły.

### A picture of a character and the dot before its line name no one

- **Decision:** D-446 · D-447 · D-445 · D-280
- **Invariant:** none
- **Good:** none
- **Bad:** none

Obrazek postaci i kropka „●” przed linią tego, co postać robi, są ukryte przed czytnikiem ekranu. Powód: postać nazywa jej imię, a to, co robi, sama linia.

### A screen is entered by a change of its address

- **Decision:** D-281 · D-502 · D-325 · D-331
- **Invariant:** none
- **Good:** none
- **Bad:** Kliknięcie pozycji „Siedziba” paska menu na samej Siedzibie, które zamyka szczegóły; zmiana zakładki albo przerysowanie ekranu, które przywracają jego stan początkowy.

Wejściem na ekran jest zmiana adresu na jego adres z adresu spoza ekranu — z innego ekranu, wstecz albo naprzód w przeglądarce, przez odnośnik, przez przeładowanie strony — a na ekranie Postać także z adresu jednej postaci na adres innej. Wejściem nie jest przerysowanie ekranu, kliknięcie jego pozycji paska menu na nim samym, które adresu nie zmienia, zmiana zakładki ani przejście między dwoma adresami jednego ekranu, jak z `#/mapy` na `#/mapy/{map}` i z powrotem. Wejście przywraca stan początkowy, który podają decyzje ekranu; reszta stanu trwa, dopóki ekran stoi. Powód: ekran żyje przez całe życie strony, więc stan początkowy przywraca mu wejście, nie jego zbudowanie.

### Program editor and the editing of a rule

- **Decision:** D-288 · D-516 · D-289 · D-290 · D-992 · D-291 · D-292 · D-293 · D-294 · D-295 · D-296 · D-297 · D-298 · D-299 · D-1018 · D-300 · D-301 · D-302 · D-303 · D-304 · D-305 · D-306 · D-308 · D-309 · D-310 · D-350 · D-363 · D-93 · D-124 · D-57 · D-171 · D-173 · D-482 · D-486 · D-491 · D-501 · D-507 · D-987 · D-988 · D-989 · D-270 · D-279 · D-39 · D-40 · D-42 · D-43 · D-44 · D-45 · D-47 · D-274 · D-396 · D-499 · D-500 · D-510 · D-811 · D-1220 · D-1221 · D-180 · D-181 · D-1232 · D-1242 · D-1243 · D-1263 · D-1370 · D-1371 · D-1372 · D-1373
- **Invariant:** none
- **Good:** Wiersz reguły, która wygrywa, na `rule-winning` z paskiem w `positive`; edycja reguły w miejscu listy, w ramce `accent`, bez cienia.
- **Bad:** none

Reguły, których nie mówi decyzja ani reguła ogólna:

- Wiersz reguły ma trzy stopnie jasności: warunek w `text`, „→” i numer w `text-label`, czynność w `text-strong` w wadze `--font-weight-emphasis`, a powód, gdy reguła nie może ruszyć, w `warning`; czas (D-293), „Wykonano {n}×” (D-93) i podpis tury (D-1263) są w `text-label` w rozmiarze podpisu. Powód: warunek jest treścią do przeczytania, nie dopiskiem (D-40).
- W komputerze za czynnością, w tej samej linii, stoi powód, a po prawej wiersza kolumna: znak „!”, czas, „Wykonano” i podpis tury, jedno pod drugim (D-1371). Długa czynność łamie się tak, żeby zostało 48 px na powód, w wyprawie także bez niego. Powód: zdanie łamie się obok kolumny i nie spycha jej pod siebie, a początek powodu i „…” zawsze widać.
- W telefonie wiersz nie ma tej kolumny (D-1371): czas, a w regule walki podpis tury zamiast „tura”, stoi na końcu linii czynności, a pod nią w rozmiarze podpisu po lewej powód i po prawej „Wykonano”. Na ekranie Programy ta linia stoi tylko z powodem albo „Wykonano”. Powód: zdanie bierze całą szerokość.
- W trakcie wyprawy wiersz nie zmienia wysokości od powodu, plakietki ani walki (D-1370): to, co przychodzi i odchodzi, ma stałe miejsce albo go nie bierze. Powód w wierszu kończy się na „…”, a cały stoi w `warning` pod zdaniem otwartej reguły, w miejscu na dwie linie w telefonie i jedną w komputerze, także pustym (D-1371). Powód: lista nie ucieka spod palca i wzroku.
- Plakietki „teraz” i „potem” stoją pod numerem reguły, jedna pod drugą, i nie biorą miejsca, więc wiersz w komputerze ma w wyprawie co najmniej 62 px (D-1372). Powód: wymiar układu poza D-43, na dwie plakietki pod numerem.
- Słowa ciosu i obrony w warunku „Przeciwnik szykuje…” mają przed sobą kolorową ikonę znaku (D-1243), bez pola, w zdaniu warunku i w komórkach wyboru; w zdaniu ikona i jej słowa nie rozdzielają się na linie (`src/browser/announced-sign.css`). Powód: znak wiąże to, co stoi nad zwierzęciem, z regułą, która na to odpowiada.
- Numer reguły i grupy stoi w kolumnie o najmniejszej szerokości `--space-xl`, a zdanie obok niej. Powód: zdanie każdej reguły i grupy zaczyna się w tym samym miejscu.
- Pasek stanu kopii przejścia stoi po lewej każdego wiersza i nagłówka, w grubości `--bar-width`, wcięty razem z wierszami, więc paski grupy i jej reguł stoją w dwóch kolumnach; wiersz pod kursorem stoi na `highlight`, o ile nie ma tła stanu. Powód: pasek grupy i pasek reguły czyta się osobno, a tło stanu mówi o regule (D-308).
- Nagłówek grupy: numer i nazwa w `text-strong` w rozmiarze `--font-size-heading` i wadze `--font-weight-emphasis`, obok liczba reguł i suma „Wykonano” w `text-label` w rozmiarze podpisu, rozdzielone „·” — w komputerze obok nazwy, w telefonie w osobnym wierszu pod nią, tak żeby wysokość nagłówka nie zależała od liczb — a w zwiniętej grupie ze znakiem wyjaśnienia (D-305) znak przed sumą „Wykonano”, pod nimi warunek jednym zdaniem w `text`. Powód: nagłówek widać inaczej niż wiersz.
- Reguły grupy, jej „+ reguła” i „Pusta grupa — przepuszcza dalej.” (D-301) stoją wcięte o `--space-m`, w telefonie o `--space-s`; wiersze rozdziela linia `divider` o grubości `--frame-width`, a grupy taka linia z odstępem `--space-l` po ostatniej części grupy i `--space-m` nad nagłówkiem, oba należące do grupy. Powód: widać, gdzie kończy się reguła, a reguła przeciągnięta nad odstępem ląduje w grupie.
- Napis „tu wyląduje” stoi na prawym końcu swojej linii w `text-strong` na `panel`. Powód: wiersz pod napisem nie prześwituje.
- Zdanie „Zmiana zeruje passę tego przejścia.”, „Zmiana zeruje passę i licznik zamówienia.”, „Zmiana zeruje passę i licznik wydobycia.” albo „Zmiana zeruje passę i czas najedzonych wędrowców.” (D-302; karmionych nazywa grupa tej mapy, jak „najedzonych rysiów”) i zdanie „Gdy warunek grupy nie jest spełniony, program pomija wszystkie jej reguły.” stoją w `text-secondary`. Powód: są wyjaśnieniem (D-40).
- Słowo łącznika, „i” albo „lub”, stoi przed częścią listy w kolumnie jednej szerokości, w `text-label`, na linii pierwszego wiersza części, a przed listą głębszą niż czwarta nad nią; pierwsza część stoi bez słowa. Powód: części jednej listy zaczynają się w jednym miejscu.
- „W nawias” listy to mały zwykły przycisk, dla czytnika „Lista w nawias”, w górnej linii ramki za przełącznikiem i jego linią (D-516); „Usuń nawias” stoi na prawym końcu tej linii, a linia za wąska łamie się w dwie. Powód: kontrolki listy stoją tam, gdzie lista się zaczyna, a działania wiersza pod jego „⋯”.
- Otwarty wiersz warunku jest wybrany w swojej grupie, a to, co rozwija — wybór warunku, przełącznik kierunku, liczba, cel — stoi pod nim w ramce warunku, wcięte, z linią w `selected` po lewej (D-279), na tle `panel`, w obu układach, i nie cofa się ani o kolumnę słów, ani o nawias. Powód: wybór stoi pod wierszem, który zmienia, w ramce jego własnej listy.
- Pole „szukaj rzeczy” wyboru rzeczy (D-299) nie dostaje samo kursora, gdy wybór się otwiera; bez wyniku w miejscu rzeczy stoi „Nic nie pasuje do „{zapytanie}”.” w `text-secondary`. Powód: w telefonie pole z kursorem wysuwa klawiaturę, która zasłania wybór, a komunikat to notatka (D-40).
- Pola rzeczy „Idź” (D-1232) stoją w rzędzie, który się łamie, a między nimi „i” w `text`. Pole to jedna ramka z nazwą rzeczy i, za linią, „✕”; zaznaczone ma ramkę w `accent` o podwójnej grubości `--frame-width`, pozostałe w `control-border`. „+ jeszcze jedna rzecz” to wspólny przycisk przerywany, a zdanie, dlaczego jest wyłączony, stoi obok w `text-secondary`. Ramka leży na przyciskach pola i nie bierze miejsca, więc pole ma wysokość przycisku obok. Powód: lista pod polami zmienia tylko zaznaczone pole.
- Po „✕” i po „+ jeszcze jedna rzecz” fokus dostaje zaznaczone pole. Powód: przycisk znika razem z kliknięciem, reguła Focus does not fall to the page.
- Usunięty otwarty wiersz ustępuje wierszowi z fokusem, inaczej pierwszemu. Powód: reguła Focus does not fall to the page.
- Element, którego gra już nie ma (D-547): na liście wyprawy jego napis stoi w `warning` (`trip-gone`), a w polu warunku wiersz pokazuje sam napis, bez numeru i ikony, jako zwykły przycisk wspólnego wyglądu. Powód: element nie działa, więc wygląda jak reguła, która nie może ruszyć, a nie jak zwykła pozycja.
- Zdanie, dlaczego reguły albo grupy nie da się skopiować (D-547), stoi na dole edycji nad przyciskami, w `text-secondary`, jak inne zdania edycji. Powód: jest wyjaśnieniem wyłączonego przycisku (D-40), a wiersz przycisków zachowuje swój układ.
- Strona wszystkich stanów nie ma próbki edycji: jej kontrolki stoją tam w swoich stanach, a zmyślony nawias pokazuje kontrolki na swoim tle, w spoczynku i pod kursorem. Powód: treść edycji to stan gry (D-45).
- Znak „!” przy regule, która na pewno nie ruszy w ręcznej wyprawie (D-305), to wspólny przycisk w wariancie `square`, mały, z tekstem „!” w roli `warning`. Powód: znak mówi o czymś, co się nie wykona, a nie o tym, co teraz wygrywa; `accent` zapraszałby tu do działania, którego nie ma.
- Zwinięta grupa, której reguła ma znak, pokazuje ten sam znak w nagłówku (D-295). Powód: gracz widzi, że w zwiniętej grupie coś wymaga uwagi, zanim ją rozwinie.
- W układzie telefonu pole dotyku znaku ma 48 × 48 px, czyli co najmniej `--touch-target-min` (D-396), a sam znak stoi po prawej, w połowie wysokości, obok całego zdania; o jego szerokość zwęża się tylko wiersz ze znakiem, a podpis tury może tam zejść do nowej linii (D-1371). Powód: znak jest jedynym przyciskiem wiersza zwykłej reguły (wiersz reguły z funkcją ma obok niego przycisk rozwinięcia, D-1147), a w telefonie gracz nie ma najechania kursorem, którym by go znalazł.
- Wiersz reguły z funkcją rozwija się zwijakiem (D-500), tym samym co w nagłówku grupy reguł, a kliknięcie reszty wiersza otwiera edycję reguły (D-288, D-1147). Powód: gracz zna ten trójkąt z grupy reguł, a wiersz sam służy już edycji.
- Zwinięty wiersz funkcji ma w wyprawie pod nazwą jedną linię w rozmiarze podpisu: powód w `warning`, a bez niego numer i czynność reguły, która działa teraz albo będzie następna, w `text-secondary`; za długa kończy się na „…” (D-1373). W telefonie „Wykonano” stoi na końcu linii warunku. Powód: nazwa funkcji, którą wpisał gracz, łamie się dopiero na szerokości wiersza.
- Wyjaśnienie znaku stoi pod swoim wierszem, wewnątrz ramki listy reguł, wcięte jak tekst wiersza: zdania w `text` na `panel`, a pod nimi mały zwykły przycisk „Pokaż obie reguły”. Nic z wyjaśnienia nie leży nad innymi wierszami. Powód: wyjaśnienie mówi, dlaczego ta reguła stoi, obok niej, a nie w oknie nad ekranem, które zasłania resztę programu (D-305, D-288).
- „Pokaż obie reguły” wyróżnia oba wiersze obrysem wewnątrz ich krawędzi (D-811), więc belka stanu wiersza zostaje widoczna. Powód: tło i belka wiersza mówią o stanie reguły (D-308).
- Gdy gracz zamknie edycję, wiersz utworzonej albo zmienionej reguły i nagłówek takiej grupy mają przez około 1 s ramkę wewnątrz krawędzi, a miejsce po usuniętej regule albo grupie linię na środku granicy wierszy, obie w `accent` i w grubości `--bar-width` (D-1221). Leżą nad listą i nie biorą w niej miejsca, a gasną tylko w `@media (prefers-reduced-motion: no-preference)`, inaczej stoją tyle samo i znikają od razu. Powód: tło i belka wiersza mówią o stanie reguły (D-308), a lista ma stać tam, gdzie gracz ją zostawił (D-1220).
- Strona wszystkich stanów nie ma próbki znaku ani wyjaśnienia: ich treść to stan gry, którego żadna funkcja symulacji nie zwróciła jako próbki (D-45). Powód: próbka zmyślonej reguły pokazałaby powód, którego gra by nie podała (D-04, D-45).

### Hints of the tutorial

- **Decision:** D-482 · D-1019 · D-501 · D-518 · D-525 · D-526 · D-528 · D-529 · D-536 · D-1193 · D-1551 · D-40 · D-42 · D-43 · D-44 · D-265 · D-272 · D-288 · D-302 · D-311 · D-396 · D-499 · D-329
- **Invariant:** none
- **Good:** Krok na `panel` w ramce `accent`, który stoi pod swoim elementem, a na telefonie późniejszej chwili najpierw przy dolnej krawędzi okna, i okno pośrodku pod paskiem menu, oba ze wspólnych kontrolek.
- **Bad:** Ekran z własnym krokiem albo oknem; krok na pasku menu, na wierszu ostrzeżeń pod nim albo na zdaniu o stracie z „Zamknij”; krok, przez który strona przewija się w bok.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Ramka kroku i okno nigdy nie sprawiają, że strona przewija się w bok.
- Na telefonie krok późniejszej chwili staje najpierw przy dolnej krawędzi okna, nad tym, co tam stoi przypięte albo co leży w otwartym arkuszu, a dopiero potem pod swoim elementem i nad nim; gdy otwarty arkusz nie zostawia mu miejsca, czeka, aż gracz go zamknie (D-536). Powód: ramka pod elementem przykrywa reguły pod nim, a gracz ma do nich dosięgnąć przewinięciem.
- Na telefonie pasek zakładek przyklejony do góry okna liczy się jako to, co leży nad oknem: element, który pasek zasłania, przewija się spod niego tak, że jego góra stoi pod dolną krawędzią paska (D-1193). Powód: pasek zasłania to, co za nim, więc tam nie widać ani kroku, ani elementu. Tak samo, w obu układach, liczy się wiersz podróży, która czeka (D-1472).
- Ramka kroku i okno nie leżą na pasku menu, na wierszu ostrzeżeń pod nim ani na zdaniu o stracie z „Zamknij” nad ekranem, a ramka kroku późniejszej chwili także na nagłówku ekranu przejścia (D-286, D-529, D-536). Powód: to miejsca, których gracz nie może stracić z oczu.
- Gdy długie zdanie o stracie zostawia oknu mniej miejsca, niż potrzebuje przycisk, przycisk okna, na który fokus przyszedł z klawiatury, przewija stronę, aż okno stoi całe; kliknięcie i otwarcie okna strony nie przewijają. Powód: okno jest przypięte do ekranu, więc przeglądarka sama do niego nie przewinie, a fokus stałby poza widokiem (D-42). Okno wyższe niż miejsce, które ma na ekranie, przewija się w środku.
- Obrazek postaci u góry okna stoi pośrodku, na tle okna, bez bursztynowej warstwy obrazka obozu. Powód: warstwa barwi scenę, a tu jest sama postać (D-272).

### The style of the mage and of the wolf

- **Decision:** D-539
- **Invariant:** none
- **Good:** Rzemieślnik w proporcjach maga, z krawędzią w ciemnym odcieniu obejmowanego materiału i trzema odcieniami nad nim; niedźwiedź i lis z kudłatym futrem w czterech albo więcej odcieniach, bez czarnej linii wokół figury.
- **Bad:** Rzemieślnik z czarnym konturem wszędzie tym samym kolorem albo o płaskich plamach w dwóch odcieniach; lis narysowany jak mag, z kilkoma gładkimi płaszczyznami; wilk przyciemniony albo obwiedziony po to, żeby odcinał się od śniegu.

Rzemieślnika rysuje się w stylu maga, a niedźwiedzia i lisa w stylu wilka.
Wzorem są obrazki maga `assets/sprites/mage-*.png` — warstwy ciała, ubrania startowego i rzeczy
noszonych — oraz cała stojąca figura maga w ubraniu startowym, którą
`node scripts/mage-sprites.mjs --standing <plik>` zapisuje na żądanie z jego materiałów,
i arkusze `assets/sprites/wolf-*.png`,
a obok nich stoją w tym stylu rzemieślnik
(`assets/sprites/craftsman-*.png`), kucharz (`assets/sprites/cook-*.png`), niedźwiedź (`assets/sprites/bear-*.png`,
z krawędzią ciemniejszą niż u wilka, w większości prawie czarną)
i lis (`assets/sprites/fox-*.png`). Postacie różnią się od siebie sylwetką,
a nie samym kolorem, i tak samo zwierzęta, także na późniejszych rysunkach.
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

  | Materiał | Kolory |
  | --- | --- |
  | czerwone sukno | `#4a1424` `#7a1f33` `#a82f41` `#cc4a52` |
  | spód ronda kapelusza | `#54202a` |
  | złoto | `#6e4a1c` `#a97830` `#d6a644` `#f2d070` |
  | fioletowa tkanina | `#241a30` `#33253f` `#463455` `#5e486e` |
  | szare spodnie | `#2e2838` `#4d4658` `#6b6278` `#8a8096` |
  | skóra ciała | `#6b3f33` `#b97f62` `#dba583` `#f0c6a4` |
  | włosy i broda | `#1f1a24` `#2f2833` `#453a48` `#64566a` |
  | buty | `#2a1a17` `#412a24` `#5b3c31` `#785244` |
  | klejnot | `#2f86b4` `#6fd3ee` `#d8f6ff` |
  | oczy | `#2b1c24` |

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

  | Materiał | Kolory |
  | --- | --- |
  | krawędź szarej sierści | `#2c2930` `#332f38` `#443e42` |
  | szara i płowa sierść | `#37333a` `#38343a` `#443e47` `#443f45` `#4a4450` `#524b4f` `#5a5254` `#5b535a` `#726864` `#7b7274` `#968a80` `#a79c94` `#b9ad9d` |
  | krawędź kremowej sierści | `#83735f` |
  | kremowa sierść i zęby | `#ab9a81` `#cdbea3` `#e6dbc5` `#f7f1e2` `#fbf7ea` |
  | nos i linia pyska | `#1b191d` `#262329` |
  | wnętrze paszczy | `#5a1f27` `#8e2f39` `#c05a5c` |
  | oko | `#f0a828` |

### The screen Siedziba

- **Decision:** D-502 · D-1690 · D-1691 · D-503 · D-983 · D-984 · D-985 · D-447 · D-217 · D-246 · D-244 · D-245 · D-507 · D-286 · D-282 · D-280 · D-330 · D-287 · D-276 · D-274 · D-275 · D-279 · D-218 · D-446 · D-54 · D-51 · D-52 · D-50 · D-184 · D-474 · D-475 · D-471 · D-467 · D-416 · D-487 · D-27 · D-285 · D-272 · D-271 · D-314 · D-315 · D-316 · D-317 · D-321 · D-349 · D-396 · D-39 · D-40 · D-42 · D-43 · D-44 · D-499
- **Invariant:** none
- **Good:** Karty postaci bez własnego tła, w ramce `control-border`.
- **Bad:** Puste kafle po ostatnim przedmiocie; błysk obrazu obozu.

Plik: `src/browser/view/headquarters.tsx` z `src/browser/headquarters.css` — obszary, siatka kart, kafle; obraz obozu ze zbliżeniem w `src/browser/view/camp-view.tsx`, który maluje `src/browser/view/camp-canvas.ts`; obrazki na kartach (`src/browser/view/character-portrait.tsx`) rysuje z warstw wspólny ludzik, `src/browser/view/standing-figure.tsx` z `src/browser/standing-figure.css`.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Zbliżenie obozu nie błyska, całe ani w części, tak jak sam obraz (D-1690). Powód: kryterium 2.3.1 (D-42).
- Zbliżenie od góry: wycinek obrazu, imię w `text-strong` w rozmiarze nagłówka, archetyp w `text-secondary`, linia obozu i rząd kontrolek „‹”, „›”, „Postać →”, „✕”; „W obozie nie ma nikogo.” stoi w `text-secondary`. Powód: nazwę czyta się najpierw (D-40).
- Zanim obrazki dojdą i tam, gdzie płótna nie da się malować, pod płótnem stoi nieruchome tło lasu, a kontrolki i słowa zbliżenia działają. Powód: rysunek nie jest potrzebny, żeby wiedzieć, kto co robi.
- Gdy kontrolka z fokusem znika z obrazu albo ze zbliżenia, fokus bierze kontrolka wybranej postaci, bez wybranej pierwszej, a przy pustym obozie sam obraz. Powód: reguła Focus does not fall to the page.
- W zbliżeniu z wykrzykników stoi tylko wykrzyknik wybranej postaci, i stoi cały, a strzałka wyboru tylko na całym obrazie. Powód: zbliżenie pokazuje też sąsiadów, a znak sąsiada czytałby się jak znak wybranej postaci, którą zbliżenie i tak trzyma na środku.
- Szczegóły przedmiotu i objaśnienie plakietki zamyka zmiana zakładki i wyjście; otwarte „+ nowa postać” z imieniem trwa przy zmianie zakładki, przerysowaniu i wyjściu. Powód: ekran żyje całe życie strony.
- Po „Zamknij” raportu z nieobecności fokus dostaje wybrana zakładka. Powód: zakładka nie ma nagłówka sekcji.
- Karta postaci nie ma własnego tła i ma ramkę `control-border`; pod kursorem tło `highlight` przy tej samej ramce, bez tła, gdy urządzenie nie najeżdża. Powód: ramkę daje D-40, brak tła próg zielonej ramki (D-42).
- Karty stoją w siatce kolumn 260–320 px (telefon: jedna), z odstępem kart sekcji, w rzędzie równej wysokości; przycisk karty stoi przy jej dole, w telefonie na całą szerokość. Powód: przyciski rzędu w jednej linii; wymiar poza D-43.
- Imię jest jedynym odnośnikiem karty do ekranu Postać, z polem kliknięcia na całą kartę; przyciski stoją nad nim i go nie otwierają, a obwódka fokusu otacza imię. Powód: czytnik czyta odnośnik imieniem (D-280).
- Karta postaci czekającej na komplet: pod linią pętli i „Zatrzymaj” stoją wiersze brakujących rzeczy (D-244), a pod nimi linia obozu; wiersz rzeczy, której nikt nie robi ani nie przynosi, w `warning`, inne w `text`, zdanie o użyciu przez obóz pod swoją rzeczą w `text-secondary` w rozmiarze szczegółu. Powód: rzeczy mówią, czemu pętla stoi, więc stoją przy niej, a podpowiedź to wyjaśnienie (D-40).
- Wiersze raportu z nieobecności stoją pod linią stanu, za linią `divider`, nad przyciskiem. Powód: to nowa część karty (D-40).
- Raport z nieobecności o pętli, która czekała na komplet: jej wiersz mówi po minutach, ile czekała, a gdy kończy nieobecność czekając, czego brakuje; zdanie nad zakładkami liczy pętle, które czekały całą nieobecność, osobno, po tych, które stanęły, a przed tymi, które chodziły, w tych samych rolach. Powód: czekająca pętla nic nie zarobiła, więc nie liczy się jako chodząca (D-246).
- Objaśnienie plakietki ma 300 px, w telefonie też jako blok przy plakietce, nie arkusz; jeden akapit w `text-secondary` w rozmiarze szczegółu, a czas do wskrzeszenia odświeża się przy każdym odczycie zegara. Powód: gracz czyta aktualny czas.
- Zamknięte „+ nowa postać” zajmuje pole karty, co najmniej 150 px (telefon 56 px); otwarte to kafelek w przerywanej ramce `control-border` z arkusza Siedziby, rosnący z treścią, z polem „Imię nowej postaci”, głównym „Załóż” i pod nimi akcją poboczną „Anuluj”. Powód: pole i „Załóż” nie są przyciskiem przerywanym.
- „Załóż” i Enter zakładają postać (D-52), „Anuluj” i Escape zamykają kafelek i czyszczą pole, a fokus dostaje zamknięte „+ nowa postać”; imię puste po obcięciu daje stan błędu pola. Przy pustej drużynie kafelek stoi otwarty, bez „Anuluj”, a Escape go nie zamyka. Powód: pierwsza postać powstaje tu (D-51).
- Gdy Zrozumienie zna więcej niż jeden archetyp, linia archetypu w otwartym kafelku jest wyborem: po jednej komórce wyboru (`ReactPickCell`, rola `selected` dla wybranej) na archetyp, z ikoną i nazwą, w kolejności poznania, w grupie z nazwą „Archetyp nowej postaci”, z pierwszym archetypem wybranym na start. Komórki stoją na tle `panel` karty zakładki bez wypełnienia; pod kursorem dostają tło `highlight`. Wybór wraca do pierwszego archetypu przy „Anuluj”, Escape w polu i założeniu postaci. Escape zamyka kafelek także z komórki, a przy pustej drużynie nie. Enter na komórce wybiera archetyp i nie zakłada postaci. Komórka ma nazwę, którą czytnik ekranu czyta jako jeden wybór. Przy jednym archetypie kafelek wygląda jak dotąd. Powód: postać nowego archetypu zakłada się od razu, bez rozwijanej listy, a pierwszy archetyp wybrany na start zostawia dawne zakładanie bez zmian (D-52, D-44).
- Pasek zapełnienia to udział miejsc zajętych przez wszystkie rzeczy w pojemności, bez najmniejszej szerokości wypełnienia, ukryty przed czytnikiem; pusta skrzynka ma sam tor. Powód: liczby niesie licznik zakładki (D-184).
- W telefonie siatka kafli ma tyle kolumn co najmniej 56 px, ile zmieści rząd, rozciągniętych na jego szerokość, nie pięć kolumn makiety, a kafel jest kwadratem o boku kolumny. Powód: kafle są kwadratowe (D-503), a 56 px trzyma cel dotyku (D-396).
- Siatka kończy się na ostatnim przedmiocie, bez pustych kafli makiety. Powód: pojemność niosą pasek i licznik (D-184).
- Podpis kafla (`title`) czyta też czytnik: „patyk: 4”, a przy egzemplarzu jego słowa z liczbami (D-475, D-467, D-471). Powód: liczba w rogu jest obrazkiem.
- Okienko szczegółów w komputerze stoi 8 px pod kaflem, a gdy tam się nie mieści, a nad nim tak, 8 px nad, nie dalej w prawo niż obszar, w stronie, z kaflem; gdy nie mieści się ani pod, ani nad nim, stoi 8 px z boku kafla, z prawej, a bez miejsca z lewej, przesunięte tak, żeby całe było w oknie przeglądarki. Nie jest wyższe niż okno przeglądarki, dłuższa treść przewija się w nim. Zmiana układu przy 1280 px zamyka szczegóły. Powód: szczegóły stoją przy kaflu, w układzie, dla którego je narysowano.
- W komputerze drugie kliknięcie otwartego kafla zostawia szczegóły. Powód: kafel jest kotwicą okienka, nie miejscem poza nim.
- Gdy kafla, który otworzył szczegóły, już nie ma, fokus bierze zakładka „Skrzynka”. Powód: reguła Focus does not fall to the page.
- Gdy skrzynka zmienia się pod otwartymi szczegółami, przedmiot liczony mówi nową liczbę, a egzemplarz idzie za sobą albo za pierwszym równym sobie (D-461); bez takiego szczegóły się zamykają, a ramka `accent` idzie za nimi. Powód: szczegóły mówią o rzeczy, nie o miejscu.
- Po wyrzuceniu pojedynczej sztuki szczegóły się zamykają, choćby w skrzynce leżała druga taka sama, a fokus wraca na kafel tego rodzaju stojący w miejscu tego, który je otworzył, a bez takiego na zakładkę „Skrzynka”. Powód: szczegóły drugiej sztuki wyglądałyby, jakby nic się nie stało.
- Pod treścią szczegółów rzeczy liczonej pole liczby i „Wszystkie” stoją w jednym rzędzie, a „Wyrzuć {n}” pod nimi. Powód: przycisk nie przeskakuje, gdy liczba na nim rośnie.
- Pytanie przy pojedynczej sztuce daje fokus „Wróć”, a „Wróć” oddaje go „Wyrzuć”. Powód: drugie naciśnięcie klawisza niczego nie wyrzuca.
- Linia Wiedzy o przedmiocie dzieli się w szczegółach przy pierwszym dwukropku na parę nazwa–wartość („Skąd”, „Bazowo, bez wprawy i umiejętności” z częściami złączonymi „ · ”). Powód: żadne słowo Wiedzy nie ginie.
- Liczby egzemplarza stoją jedną linią w `text` między opisem a parami, bez „{Przedmiot} — ” (`pieceWords`): „16/22 ciosów, 14 obrażeń”. Powód: nazwa stoi tuż wyżej.
- Okno „Autorzy grafiki” ma nagłówek „Autorzy grafiki” i listę rozwiniętą bez drugiego zwijania; przy otwarciu fokus bierze okno, po zamknięciu odnośnik „Autorzy grafiki”. Powód: okno pokazuje całą sekcję (D-27).
- Linia podróży na karcie postaci, „Podróże: najdalej 31 kafelków, z powrotem 18”, stoi pod wszystkim, co karta mówi o bieżącym zajęciu postaci, z „Zatrzymaj” włącznie, a nad raportem i przyciskiem na dole; przy „Najdalej” równym 0 nie stoi. Powód: rekordy mówią o postaci, nie o jej zajęciu, więc stoją po nim (D-447, D-1531).

### The screen Postać

- **Decision:** D-445 · D-1690 · D-446 · D-170 · D-447 · D-454 · D-456 · D-461 · D-462 · D-467 · D-471 · D-474 · D-481 · D-58 · D-144 · D-199 · D-200 · D-492 · D-494 · D-496 · D-513 · D-217 · D-218 · D-244 · D-245 · D-287 · D-280 · D-281 · D-282 · D-276 · D-272 · D-288 · D-289 · D-291 · D-39 · D-40 · D-42 · D-43 · D-44 · D-47 · D-396 · D-274 · D-499 · D-500
- **Invariant:** none
- **Good:** Dwa tłuki ze skrzynki jako dwie komórki wyboru.
- **Bad:** Liczba ciosów na kafelku miejsca; ludzik w trzykrotności obrazka.

Plik: `src/browser/view/character-screen.tsx` z `src/browser/character-screen.css` — obszary, karta nagłówka, zakładki; „Wyposażenie” w `src/browser/view/character-gear.tsx`, „Umiejętności” w `src/browser/view/character-trees.tsx`; ludzika (`src/browser/view/character-figure.tsx`, style w `src/browser/standing-figure.css`, bo rysuje go też okno samouczka) i obrazek w karcie nagłówka (`src/browser/view/character-portrait.tsx`) rysuje z warstw wspólny ludzik, `src/browser/view/standing-figure.tsx` z `src/browser/standing-figure.css`.

Reguły, których nie mówi decyzja ani reguła ogólna:

- „← Siedziba” stoi nad kartą nagłówka w `text-secondary`, bez podkreślenia, pod kursorem na `highlight`; w telefonie trzyma cel `--touch-target-min` w bloku `@media` arkusza, z tekstem pośrodku, bez tła, gdy urządzenie nie najeżdża. Powód: nie znaczy miejsca gracza, pasek znaczy Siedzibę (D-280).
- Obrazek w karcie nagłówka stoi w polu o promieniu 8 px, w skali 2,25. Powód: nieruchomy obrazek w skali ułamkowej nie drga (D-446).
- Nazwa archetypu stoi w `text-secondary`, a plakietka wskrzeszeń pod linią stanu, po zatrzymaniu pętli pod „Pętla zatrzymana …”. Powód: plakietka jest jedna dla drużyny (D-217).
- W telefonie „Wybierz mapę →” albo „Zatrzymaj” stoi pod faktami na całą szerokość karty, z celem `--touch-target-min`. Powód: to jedyne działanie karty (D-447).
- Karta nagłówka postaci czekającej na komplet: pod linią faktów stoją wiersze brakujących rzeczy (D-244), a pod nimi linia pracy w obozie, przed plakietką, w rolach jak na karcie w Siedzibie; „Zatrzymaj” zostaje w miejscu przycisku karty nagłówka, w telefonie pod tymi wierszami. Powód: te same wiersze co na karcie postaci, a przycisk w jednym miejscu w każdym stanie (D-447).
- Listy „Program na mapę” i „Program w obozie” stoją na dole karty w dwóch kolumnach równej szerokości, w telefonie jedna pod drugą. Nazwa listy stoi nad nią w `text-label` w rozmiarze podpisu, lista bierze całą szerokość kolumny. Pod listami nie stoi żadne zdanie (D-446). Plik: `src/browser/view/character-programs.tsx`. Powód: lista wygląda jak „Program” w karcie „Wyślij na wyprawę”, bo zmienia ten sam przydział (D-40, D-170).
- Otwarty wybór miejsca i rozwinięte drzewa trwają przy zmianie zakładki, a znikają przy wejściu na ekran, też na inną postać. Powód: ekran buduje się od nowa dla każdej postaci.
- Licznik drzew pod „Umiejętności” stoi w `text-label`, odmieniony: „1 drzewo”, „4 drzewa”, „5 drzew”. Powód: polska odmiana.
- „Wyposażenie” ma w komputerze kolumnę 360 px z ludzikiem i kafelkami, a 32 px dalej resztę, w telefonie jedną kolumnę z odstępem 8 px. Powód: wymiary układu poza D-43.
- Ludzik stoi w czterokrotności pikseli rysunku, dwa razy większy niż postać na obrazie obozu w układzie komputera, nie w wielkości makiety. Powód: D-445 i obraz obozu w dwukrotności (D-1690).
- Kafelki miejsc: siatka kolumn 64 px, reszta, 64 px i czterech rzędów po 64 px, odstęp 8 px, najwyżej 340 px, wyśrodkowana; po lewej „Głowa”, „Tułów”, „Nogi”, po prawej „Ręka główna”, „Druga ręka”, „Plecy”, ludzik pośrodku przez trzy rzędy, w czwartym trzy kieszenie. Powód: wymiar układu poza D-43.
- Kafelek zajętego miejsca ma samą ikonę 32 × 32 px; czytnik czyta „{miejsce}: {rzecz}”, kieszenie po numerach („Kieszeń 1: opatrunek”), a broń w ręce głównej i egzemplarz słowami wiersza zużycia. Powód: obok ikony nie ma tekstu, a trzy opatrunki nie brzmią jednakowo (D-467).
- Kafelek pustego miejsca niesie nazwę miejsca w `text-label` 12 px, nie w `text-disabled` ani przezroczystością. Powód: puste miejsce da się wybrać (D-40).
- Druga kolumna „Wyposażenia” od góry: „Kliknij miejsce, żeby coś założyć ze skrzynki albo zdjąć.” w `text-secondary`, wiersze zużycia, wybór miejsca. Powód: liczby czyta się przed zmianą (D-461).
- Wiersz zużycia ma ręka główna z bronią albo z egzemplarzem i każde inne miejsce z egzemplarzem, w kolejności „Ręka główna”, „Druga ręka”, „Głowa”, „Tułów”, „Nogi”, kieszenie; nigdy „Plecy”, puste miejsce, ręka bez broni i bez egzemplarza ani kieszeń z rzeczą liczoną. Wiersz: ikona 16 px, nazwa miejsca w `text-secondary` drobnym pismem w kolumnie co najmniej 88 px, słowa w `text`, linia `divider` z odstępem 5 px, łamanie między słowami. Powód: „Plecy” się nie zużywają (D-481), a słowa to wartości.
- Słowa wiersza idą za rodzajem: „Patyk — 8/8 ciosów”, „Tłuk — 16/22 ciosów, 14 obrażeń”, „Czapka z włókna — 480/500 min, −9 % chłodu”, „Tarcza ze skóry — 14/20 ciosów, zdejmuje 2 obrażenia”, „Napierśnik — 30/40 ciosów, zdejmuje 2 obrażenia, −10 % chłodu”, „Toporek — 24/30 użyć, 4 min szybciej”, „Kilof — 24/30 użyć”, „Osełka — 5/6 użyć”; {n} to {limit} bez zużycia, rangi nic do egzemplarza nie dokładają, liczba odmienia rzeczownik, a liczby daje symulacja (`wearWords`, `pieceWords`). Powód: te słowa stoją też na ekranie przejścia i w skrzynce (D-467, D-471).
- Liczby zużycia stoją tylko w wierszach zużycia, nagłówku wyboru, nazwie kafelka dla czytnika i komórkach wyboru, a na Siedzibie w kaflu egzemplarza, nigdy na kafelku miejsca ani kaflu przedmiotu; zużycie odzieży, tarczy i napierśnika widać tylko tu. Powód: kafelek zostaje przy ikonie (D-467).
- Dotknięcie kafelka wybiera go i otwiera wybór pod wierszami zużycia (telefon: pod kafelkami); inny kafelek przenosi wybór, a drugie dotknięcie, wybór przedmiotu albo „Zdejmij” go zamykają; wejście zaczyna bez wyboru. Blok wyboru: promień 6 px, odstęp 12 px, `highlight`, bez ramki. Powód: rzecz wyodrębniona bez ramki (D-40).
- Nad komórkami stoi „{miejsce}: {rzecz}” albo „{miejsce}: nic”, kieszenie po numerach, w `text-strong`; broń w ręce i egzemplarz słowami wiersza zużycia. Powód: nazwę czyta się najpierw (D-40).
- Komórki wyboru: każdy pasujący rodzaj liczony w sztukach z ikoną, nazwą i liczbą („4 × patyk”) i każdy pasujący egzemplarz osobno, z ikoną i słowami rodzaju, nie „2 × tłuk”; rodzaje w kolejności danych, egzemplarze w kolejności przybycia do skrzynki; komórka przenosi ten egzemplarz; nic spoza skrzynki; przy zajętym miejscu „Zdejmij” bez ikony. Powód: ikonę ma czynność programu (D-291), „Zdejmij” nią nie jest; kolejność daje D-474.
- Wyszarzona komórka ma powód w `text-secondary`, „Zdejmij” powód „skrzynka pełna” albo „wolne miejsce w skrzynce zajmą rzeczy już zdjęte” (D-460); gdy nic nie pasuje, stoi „W skrzynce nie ma nic, co tu pasuje.” w `text-secondary`, przy zajętym miejscu z „Zdejmij”. Powód: gracz wie, czemu nie wybrać (D-289).
- Wiersz drzewa: kolumny `36px minmax(160px, 1.4fr) auto minmax(120px, 1fr) auto auto`, odstęp 14 px, 12 px nad i pod, linia `divider` pod nim; zwijak, nazwa w `text-strong`, „+{n} pkt czeka w pętli” w `text` drobnym, nie w `positive`, „poziom {p}” w `text-secondary`, pasek, „{wprawa} / {próg}” albo „najwyższy” w `text-secondary` drobnym, „{k} pkt” w `text-strong` tylko przy punktach; w telefonie `36px 1fr auto`, pasek pod nazwą na dwie ostatnie kolumny. Powód: „czeka w pętli” to treść, nie stan, który działa (D-39).
- Gałęzie stoją pod wierszem drzewa 38 px od lewej (telefon bez wcięcia), kafelki rzędu w kolumnach równej szerokości, wspólnych dla rzędów, i równej wysokości. Kafelek to blok w linii `divider`, nie kontrolka: nazwa `text-strong`, kropki „●” i „○” w `text` czytane „stopnie {r} z {m}”, opis `text-secondary`, „teraz {w} → po kupnie {w}” w `text` (pełna gałąź: samo „teraz”), przy kupionej „Drugiej skórze” „Dłuższa otulina” i „Trwała otulina” mają w miejscu „teraz → po kupnie” zdanie „Nic nie dodaje przy „Drugiej skórze”” (D-199), „cena {c}” `text-secondary`, póki jest stopień, na dole „Kup” i „Cofnij”; słowa łamią się w kafelku. Powód: kafelek niesie dwa przyciski, sam nie jest klikany.
- Rząd poza poziomem drzewa: „od poziomu {n}” w `text-secondary`, przerywane ramki, nazwa i kropki w `text-disabled`, opis, „teraz → po kupnie” i cena w `text-secondary`. Powód: `text-disabled` nie ma kontrastu do czytania (D-42), a gracz widzi, co otworzy poziom (D-494).
- Gdy „Kup” albo „Cofnij” z fokusem samo się wyłącza, fokus przechodzi na drugi przycisk kafelka, a gdy i ten jest nieaktywny, jak „Cofnij” w trwającej podróży po wydaniu ostatniego punktu, na zwijak drzewa, w którym stoi kafelek. Powód: reguła Focus does not fall to the page.
- Na ekranie Postać rekordów podróży nie ma, ani w karcie nagłówka, ani w wyposażeniu. Powód: rekordy stoją tam, gdzie postać się wysyła (D-447).
- Zdanie w zakładce „Umiejętności” trwającej podróży, „Postać jest w podróży. Kupiony stopień działa od razu, a cofnąć go można dopiero po podróży.”, stoi nad drzewami i znika po jej końcu; „Kup” działa przez całą podróż, „Cofnij” jest wtedy nieaktywne. Powód: gracz musi wiedzieć, czemu „Cofnij” stoi nieaktywne (D-287, D-492).

### The screen Mapy

- **Decision:** D-1013 · D-1014 · D-1015 · D-1020 · D-325 · D-326 · D-327 · D-328 · D-329 · D-331 · D-332 · D-333 · D-439 · D-440 · D-441 · D-466 · D-541 · D-986 · D-1022 · D-243 · D-133 · D-134 · D-149 · D-188 · D-217 · D-244 · D-274 · D-279 · D-287 · D-281 · D-27 · D-39 · D-40 · D-42 · D-43 · D-44 · D-54 · D-55 · D-170 · D-180 · D-271 · D-272 · D-276 · D-282 · D-389 · D-396 · D-447 · D-482 · D-489 · D-490 · D-499 · D-504 · D-505 · D-506 · D-1470 · D-1471 · D-1530 · D-1531
- **Invariant:** none
- **Good:** W „Co daje” rozwiązane mapy pierwsze w grupie.
- **Bad:** Kółko nieznalezione przygaszone przezroczystością; „niedźwiedź: 24 z 120”.

Plik: `src/browser/view/maps-screen.tsx` z `src/browser/maps-screen.css` — obszary, kolumny strony mapy; przełącznik postaci w `src/browser/view/maps-who.tsx`; karta w `src/browser/view/send-card.tsx`; obrazek postaci na jej kafelku (`src/browser/view/character-portrait.tsx`) rysuje z warstw wspólny ludzik, `src/browser/view/standing-figure.tsx` z `src/browser/standing-figure.css`; pasek „Podróż” nad krainami i obraz trzech krain `src/browser/view/journey-strip.tsx` z `src/browser/journey-strip.css`, strona podróży `#/mapy/podroz` `src/browser/view/journey-page.tsx` z `src/browser/journey-page.css` i kartą „Wyślij w podróż” `src/browser/view/journey-card.tsx`.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Pole szukania stoi obok tytułu „Mapy”, w wąskim wierszu pod nim, z napisem i podpowiedzią „Szukaj mapy albo zasobu” i lupą maską w `text-label` po lewej w ramce, przed tekstem pola. Powód: znak interfejsu maską bierze kolor tekstu obok (D-27, D-43).
- Szukanie pomija wielkość liter i spacje na brzegach i bierze polską literę za zwykłą („l” znajduje „ł”); bez wyniku w miejscu list stoi „Nic nie pasuje do „{zapytanie}”.” w `text-secondary`. Powód: D-325 nie odróżnia polskich liter, a komunikat to notatka (D-40).
- Liczniki zakładek: „{n} czeka” w `accent` pod „Krainy”, póki mapa czeka, inaczej nic; „lista po zasobach” w `text-label` pod „Co daje”; „{m} z {n}” w `text-label` pod „Postęp”, rozwiązane na wszystkie z danych. Powód: `accent` zaprasza do działania (D-499), pozostałe nie.
- Licznik krainy w `text-secondary`: w komputerze „{m} z {n} rozwiązanych” w rozmiarze treści, w telefonie „{m} z {n}” w rozmiarze podpisu; n to wszystkie mapy krainy. Przy wybranej postaci przed liczbą stoi „{imię}: ”, także w liczniku „Postęp” nad listą, który czyta się wtedy „{imię}: {m} z {n} poznanych”. Powód: tak rysuje makieta, a mniejsza liczba mówi, czyja jest (D-325).
- Strzałki po prawej nagłówka krainy, tylko w komputerze: wspólne przyciski `square` „‹” i „›”, nazwane „W lewo” i „W prawo”, nieaktywne na końcu pasa. Powód: w telefonie pas przewija się przeciągnięciem (D-331, D-396).
- Zanik pasa stoi przy lewej krawędzi pasa przewiniętego od początku i przy prawej, gdy za nią coś stoi; „jeszcze {n} →” liczy kółka, kłódki też, ze środkiem za prawą krawędzią, a przy zerze go nie ma. Powód: za krawędzią stoją kółka (D-331), a kłódka jest kółkiem.
- Pas ma 200 px (telefon 180 px), góra strony mapy 180 px (120 px); większy obraz jest ucięty i wyśrodkowany w pionie, a dłuższy pas powtarza obraz w bok. Powód: wymiary poza D-43; obraz bez rozciągania i skali ułamkowej (D-389).
- Kółka stoją co 140 px (telefon 96 px), skrajne 80 px (56 px) od końców ścieżki. Powód: geometria rysunku, którą D-43 zwalnia.
- Kółko z nazwą to jeden odnośnik do `#/mapy/{map}`; ikona mapy, która czeka, to ikona pierwszego napastnika z danych mapy. Powód: jedna mapa to jeden cel klawiatury i czytnika (D-281, D-332).
- Czytnik czyta kółko na pasie i kółko stanu w listach jako „Rozwiązana”, „Rozwiązana przez kogoś innego” albo „Otwarta” (na pasie „Czeka”), nie jako „✓”, „●” albo „○”. Powód: znak jest obrazkiem (D-134, D-1014).
- Przełącznik postaci to wspólne przyciski wybrane w grupie, w rzędzie, który się zawija, z obrazkiem przed imieniem; wybrany ma ramkę `selected` podwójnej grubości, jak wybrany kafelek postaci, a w telefonie odstępy i boki przycisków są węższe. Powód: tak rysuje makieta, a przycisk trzyma cel dotyku (D-396).
- Zmiana wyboru nie przenosi fokusu: zostaje na wciśniętym przycisku. Powód: reguła Focus does not fall to the page.
- Kłódka nie jest odnośnikiem ani przyciskiem i nie stoi w kolejności klawiatury. Powód: nie otwiera strony (D-149).
- Kółko, którego szukanie nie znajduje, rysuje ramkę, znak i podpis kolorem z D-331 zmieszanym z `panel` w udziale z pliku tokenów, a ikona zwierzęcia gaśnie w tym samym udziale razem ze swoim obrysem w `accent`. Powód: większe przygaszenie zeszłoby poniżej progów D-42 (D-325).
- Przyciemnienie pasa samych kłódek i obrazu kafelka postaci, której nie da się wybrać, ocenia się okiem. Powód: D-42 nie daje obrazowi progu.
- Katalog trzyma swoje miejsce w pionie, póki ekran stoi, także pod inną zakładką, a „← Mapy” je przywraca; kółko otwiera stronę mapy od góry okna. Powód: gracz wraca tam, gdzie był (D-325).
- „Co daje” grupuje mapy po zasobie, od dającego najmniej otwartych map; nagłówek grupy to ikona, nazwa i z prawej liczba otwartych map, a w grupie najpierw rozwiązane, potem kolejność danych. Powód: D-466 powołuje się na tę regułę.
- Wiersz w „Co daje” ma pod faktami liczby zasobu grupy: „≈ {n} z {kafelki} · po {zapas}” i „+1 co {min} min” albo „nie wraca” w `warning`; mapa znaleziona po zasobie stoi tylko w jego grupie, po nazwie w każdej swojej, a grupa bez wiersza nie stoi. Powód: wiersz stoi tam, gdzie go znaleziono (D-325); „nie wraca” to coś, co się nie wykona (D-39).
- „Postęp” ma każdą krainę z danych z nagłówkiem i „{m} z {n}” w `text-secondary`; puste miejsca to przerywane kreski w `text-disabled`, bez nazwy, trzech długości po kolei, których przy szukaniu nie ma, a kraina bez wyniku szukania nie stoi. Powód: puste miejsce nic nie oferuje (D-40), a mapy nieotwartej nie wolno nazwać (D-149).
- Wiersz mapy w listach: kółko stanu, nazwa w `text` i z prawej ikony napastników, a pod nazwą fakty w `text-secondary`: czas passy („12 h”, inaczej w minutach), „{n} min najedzeni wędrowcy” albo „{n} min najedzone rysie”, słowami grupy tej mapy, gdy warunek żąda, by karmieni zostali najedzeni (D-133), „{n} do pokonania”, „{n} × {Przedmiot}” (nazwa z danych, wielką literą), gdy warunek żąda sztuk w plecaku, „{n} × {Przedmiot} do zrobienia”, gdy żąda sztuk zrobionych na mapie, a przy kilku przedmiotach „{komplet} do zrobienia” z nazwą z danych, bez listy przedmiotów, „{n} × {Przedmiot} do wydobycia”, gdy żąda sztuk wydobytych na mapie, „⊘ wnosisz {n}” i „wynosisz {n}” w `warning`, „bez ognia {n} min” i „krok {n} min”, gdy krok odstaje od większości map (D-333). Fakt nie łamie się w środku, wiersz łamie się między faktami. Powód: fakt przeniesiony w całości czyta się jako jedna liczba.
- Rekord niedźwiedzia, „niedźwiedź: {n} z {zdrowie}” w `text`, stoi jako ostatni fakt wiersza mapy, której dane go nazywają, a na stronie mapy pod wierszem szansy; przed liczbą, której pierwsze słowo zaczyna się od „sze” albo „st” albo jest zerem, stoi „ze”: „ze 120”, „z 24”. Powód: polszczyzna.
- „Cel”: paski wymagań puste, bo strona nie zna przejścia; przy wymaganiu sztuk ikona przedmiotu i pod wierszem „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”; przy sztukach zrobionych na mapie po pozostałych paskach stoi pasek „Zrobione tutaj: {przedmiot}” dla każdego przedmiotu zamówienia, także w komplecie, z ikoną przedmiotu, a przy sztukach wydobytych na mapie tak samo pasek „Wydobyte tutaj: {materiał}”; to zdanie stoi pod paskami raz, bez wiersza „{n} × {przedmiot} w plecaku”, i nie jest pisane drugi raz, gdy ten wiersz już je niesie; a pod paskami zdanie warunku rozwiązania, a pod nim, na mapie z karmionymi, „Do nakarmienia: {n} wędrowców” albo „Do nakarmienia: {n} rysie”, słowem grupy tej mapy, i, na mapie, która daje przepis, „Nagroda: przepis na {danie}”, z „ · poznany”, gdy konto go zna (D-1094); zdania w `text-secondary` w rozmiarze szczegółu (D-133). Powód: zdania są wyjaśnieniem (D-40).
- „Teren” to tabela: podpis w `text-secondary`, wartość w `text`, dopisek („— drożej niż zwykle”) w `text-secondary`. W „Co tu jest” ikona stoi w osobnej kolumnie, a pod nazwą szczegół w `text-secondary` drobnym; zasób w `text` z „≈ 16 z 16 kafelków · po 12 · +1 co 30 min” albo „nie odnawia się” w `warning`, stworzenie w `danger`. Powód: role według D-39 i D-40.
- „Odbiera” pisze „wnosisz najwyżej {n}”, „wynosisz najwyżej {n}”, na mapie z listą rzeczy, których się nie wnosi, „Na tę mapę nie wniesiesz: {rzeczy}.” z całą listą nazw z danych po przecinku, i „gasi: {umiejętność}” dla każdej w kolejności danych, w `warning`; stoi też na mapie z samą listą. Powód: każda linia mówi, co się nie wykona (D-39).
- Za linią kafelka postaci nie stoi „ⓘ”. Powód: „ⓘ” ma tylko klikalna plakietka (D-217).
- Wybrany kafelek postaci ma ramkę `selected` podwójnej grubości, z drugą linią w środku ramki. Powód: treść kafelka się nie przesuwa.
- „Brakuje do kompletu: …” stoi w `text-secondary` w rozmiarze treści tuż pod nieaktywnym „Wejdź jako {imię} →”, o mniejszy odstęp niż inne wiersze karty, a w pasku telefonu w osobnej linii pod programem i liczbą reguł, w rozmiarze szczegółu; w obu miejscach jest opisem przycisku dla czytnika (`aria-describedby`), a „Wejdzie: …” wtedy nie stoi. Powód: gracz czyta przy wyłączonym przycisku, czego brakuje w skrzynce (D-1022).
- Linia wprawy mapy w `text-secondary` w rozmiarze szczegółu stoi pod „Wejdź jako {imię} →”, w jednym wierszu z „Oceń na 12 ziarnach” i „Puść w pętlę”. Powód: dopisek (D-40) przy akcjach sekcji (D-274).
- „Komplet nie jest gotowy: postać zacznie od czekania w obozie.” w `text-secondary` stoi przy „Puść w pętlę”, a „Oceniono z pełnym kompletem, bo postać na niego czeka.” z „Dziś brakuje: …” po nim, w `text-secondary`, ostatnie pod wynikiem oceny, liczone ze skrzynki przy każdym rysowaniu. Powód: to dopiski, nie ostrzeżenia (D-40), jak zdanie pod wyłączonym przyciskiem (D-243, D-1022).
- Wynik oceny: nagłówek w `text-strong`, „rozwiązane” w `positive`, „{archetyp} zamarzł”, „{archetyp} umarł z głodu” albo „{archetyp} zginął w walce” „w {m}. minucie” w `danger`, gdzie {archetyp} to słowo archetypu ocenianej postaci z danych, małą literą (u maga „mag”, u rzemieślnika „rzemieślnik”), „bez rozstrzygnięcia po {pułap} minutach” w `warning`, zdanie, że ocena nic nie kosztuje, w `text-secondary`. Powód: znaczenia ról (D-39, D-40); śmierć w pętli grozi utratą postaci.
- „oceniono z zapasem, którego dziś nie ma w skrzynce” obok „12 z 12” bez odznaki stoi w `warning`. Powód: coś nie zadziała tak, jak wynik obiecuje (D-39).
- Po „Puść w pętlę” albo „Puść mimo to” fokus dostaje kafelek postaci, na którą przeszedł wybór, a bez takiej nagłówek „Wyślij na wyprawę”, który poza tym nie stoi w kolejności klawiatury. Powód: reguła Focus does not fall to the page.
- „Wróć do niego i je zakończ, żeby wysłać postać.” pod nieaktywnym „Wejdź jako {imię} →” jest odnośnikiem w `text-secondary`, jak reszta zdania. Powód: odnośnik to część zdania (D-287).
- Reguły, których postać nie wykona, stoją w karcie jako zdanie i lista z kropkami w `warning`, w rozmiarze treści, a długi wiersz łamie się w karcie. Powód: jedna reguła to jeden punkt, a kolor jest ten sam co przy innych ostrzeżeniach karty (D-39).
- Pasek telefonu stoi za kartą i przykleja się do dołu okna (`position: sticky`), a na końcu strony spoczywa o krok odstępu pod kartą. Powód: koniec strony da się przewinąć spod paska, także wyższego.
- Pasek telefonu leży nad ekranem i jego warstwami; krok go omija jako strefę wolną (D-329). Powód: stoi stale, więc nic nie zasłania „Wejdź →”.
- Pasek telefonu sięga krawędzi okna przez boczny odstęp, z odstępami makiety z tokenów; imię w `text-strong`, pod nim program w `text-secondary` drobnym, niżej, gdy są takie reguły, „nie wykona {n} z {m} reguł” w `warning` tego samego rozmiaru, „Wejdź →” w wysokości zwykłego przycisku. Powód: większy jest tylko samotny przycisk karty (reguła Main button, secondary action and tab).
- Przytrzymanie karty w oknie, zanik pasa, „jeszcze {n} →” i pasek telefonu sprawdza agent w przeglądarce, nie test. Powód: jsdom nie stosuje układu.
- Pas „Podróż” nad krainami w miejscu napisu „Las · Pustkowie · Martwa strefa” pokazuje przy wybranej postaci „{imię} · najdalej {n} kafelków · najdalej z powrotem {n}”; przy „Cała drużyna” albo bez przełącznika postać z największym „Najdalej”, przy równych pierwsza w drużynie; przy „Najdalej” równym 0 zostaje napis z krainami. Powód: przełącznik wybiera, czyje rekordy pas pokazuje, a przycisk pasa działa jak dotąd (D-1013, D-1470).
- Strona podróży ma nad „Krainami” sekcję „{imię} w podróży” o postaci wybranej w karcie „Wyślij w podróż”: wiersze „najdalej” i „najdalej z powrotem”, każdy z liczbą „18 kafelków od obozu”, także 0, a pod nimi zdanie „Wprawę daje tylko to, co {imię} zrobi dalej niż 18 kafelków od obozu, jeśli wróci.”, a przy progu 0 „Wprawę daje wszystko, co {imię} zrobi poza obozem, jeśli wróci.”. Bez wybranej postaci sekcji nie ma; w telefonie stoi pod kartą wysyłania, nad „Krainami”. Powód: liczby mówią, gdzie stoi próg, a zdanie, co z niego wypłaci powrót (D-1470, D-1530).

### The screen Programy

- **Decision:** D-166 · D-165 · D-167 · D-991 · D-169 · D-179 · D-180 · D-295 · D-298 · D-288 · D-93 · D-544 · D-402 · D-514 · D-507 · D-280 · D-281 · D-282 · D-421 · D-39 · D-40 · D-44 · D-274 · D-275 · D-396 · D-499 · D-500 · D-1148
- **Invariant:** none
- **Good:** Edytor po prawej listy programów, w telefonie pod nią.
- **Bad:** Kopia przejścia w edytorze na ekranie Programy.

Plik: `src/browser/view/program-list.tsx` z `src/browser/programs-screen.css` — lista, pod nią lista „Funkcje” z `src/browser/view/function-list.tsx`; panel `src/browser/view/program-panel.tsx`; edytor `src/browser/view/rule-list.tsx`, edycja reguły `src/browser/view/rule-editing.tsx` i `src/browser/view/rule-panel.tsx`.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Przełącznik „Wchodź z tym, co jest” / „Czekaj na komplet” stoi w rozwiniętej sekcji „Plan wyprawy”, między jej wierszem a listą „Zabierz”, a w wierszu zwiniętej sekcji „czeka na komplet” stoi w `text-secondary` za rzeczami. Powód: przełącznik mówi, jak ta lista wchodzi, więc stoi tuż nad nią, a słowa w wierszu są dopiskiem do planu.
- Znak „obóz” stoi za nazwą programu obozowego w `text-label` w rozmiarze podpisu, a w telefonie, gdy nazwa się łamie, obok niej, nie pod nią. Powód: nazwę wpisuje gracz i może brzmieć tak samo jak znak (D-991).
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

- **Decision:** D-314 · D-620 · D-621 · D-622 · D-711 · D-311 · D-515 · D-1420 · D-280 · D-281 · D-282 · D-346 · D-288 · D-482 · D-130 · D-132 · D-133 · D-135 · D-148 · D-271 · D-272 · D-291 · D-315 · D-316 · D-317 · D-319 · D-320 · D-321 · D-322 · D-334 · D-335 · D-336 · D-308 · D-349 · D-364 · D-720 · D-365 · D-366 · D-367 · D-372 · D-373 · D-415 · D-337 · D-509 · D-450 · D-178 · D-04 · D-407 · D-57 · D-58 · D-62 · D-64 · D-125 · D-186 · D-387 · D-455 · D-467 · D-471 · D-338 · D-339 · D-343 · D-344 · D-383 · D-46 · D-512 · D-513 · D-368 · D-370 · D-173 · D-122 · D-124 · D-185 · D-216 · D-188 · D-179 · D-208 · D-323 · D-507 · D-501 · D-276 · D-279 · D-39 · D-40 · D-42 · D-43 · D-44 · D-396 · D-499 · D-550 · D-551 · D-552 · D-553 · D-554 · D-555 · D-830 · D-831 · D-832 · D-833 · D-834 · D-835 · D-1100 · D-1300 · D-1240 · D-1242 · D-1243 · D-1260 · D-1262 · D-1263 · D-1264 · D-1473 · D-1476 · D-1490 · D-1491 · D-1595 · D-1530 · D-1532 · D-1533
- **Invariant:** none
- **Good:** Plakietka nad głową maga nad ciepłem sceny, w swoich kolorach.
- **Bad:** Szron pod ciepłem i złotem sceny.

Plik: `src/browser/view/run-screen.tsx` z `src/browser/run-screen.css` — obszary, jedno drzewo obu układów, zakładki telefonu (`src/browser/view/controls/react-tab-bar.tsx`), ramka sceny z elementami nad płótnem, okno końca; nagłówek z „⋯” `src/browser/view/run-header.tsx` (`src/browser/view/controls/react-more-menu.tsx`), ramka „Teraz / Potem” `src/browser/view/now-rows.tsx`, świat z plakietkami plecaka i wyposażenia `src/browser/view/world-area.tsx` (`src/browser/view/controls/react-item-badge.tsx`), wartości karmionych `src/browser/view/fed-row.tsx` z `src/browser/view/fed-lines.ts` i `src/browser/fed-row.css`, rysunek mapy z oknem dużej mapy `src/browser/view/map-card.tsx`, rysunki podróży w `src/browser/journey-map.css`: strzałka do obozu `src/browser/view/camp-arrow.ts`, ramka świata w telefonie `src/browser/view/journey-world-frame.tsx`, a dokąd ją można przesunąć `src/browser/view/journey-pan.ts`, scena `src/browser/view/scene-view.tsx` (płótno, nieruchomy obrazek i elementy strony nad płótnem), gospodarz płótna `src/browser/view/scene-host.ts`, krajobraz i światło mapy `src/browser/view/map-landscape.ts`, ruch i jego czasy `src/browser/view/scene-timeline.ts`, `src/browser/view/scene-thing.ts` i `src/browser/view/scene-movement.ts`, walka `src/browser/view/scene-fight*.ts` (plan tur, klatka walki i to, co scena z niej pokazuje) z `src/browser/view/scene-turn-looks.ts` (co pokazuje tura) i `src/browser/view/fight-time.ts` (czas tur), wiersz stworzenia `src/browser/view/opponent-row.tsx` z `src/browser/opponent-row.css` i `src/browser/view/fight-strength.ts` (siły obu stron w turze, którą pokazuje scena), warstwy tego, co postać nosi, `src/browser/view/worn-layers.ts`, spotkana postać archetypu `src/browser/view/scene-archetype.ts`, kamera `src/browser/view/scene-closer-view.ts`, przejście między krainami `src/browser/view/scene-passage.ts`, wspólny czas obu `src/browser/view/scene-going.ts`, rysunek `src/browser/view/stage.ts` z plikami `src/browser/view/stage-*.ts`, wiersz ciała `src/browser/view/body-row-cells.tsx`, kronika `src/browser/view/tabs-area.tsx`, okno końca `src/browser/view/end-window.tsx`; edytor `src/browser/view/rule-list.tsx`, edycja reguły `src/browser/view/rule-editing.tsx` i `src/browser/view/rule-panel.tsx`.

Sekcja obejmuje też ekran podróży (D-1473, `src/browser/view/journey-entry.ts`), który jest tym samym ekranem, razem z oknem jego końca, „Koniec podróży”.

Reguły, których nie mówi decyzja ani reguła ogólna:

- Oba układy stawiają jedno drzewo w kolejności telefonu — świat, program z paskiem odkrycia i paskiem zakładek, plecak z rysunkiem mapy, obszar zakładek — a komputer rozstawia je siatką, nie `order`; treść niewybranej zakładki jest `hidden`, nie usunięta. Powód: czytnik i klawiatura idą za dokumentem, a zmiana szerokości nie buduje części od nowa.
- „Restart”, przy którym brakuje kompletu (D-179), jest nieaktywny w nagłówku, w oknie końca i w „⋯”; „Brakuje do kompletu: …” stoi w `text-secondary` pod przyciskiem, a w „⋯” w linii zaraz za akcją, i opisuje go czytnikowi ekranu. Powód: gracz czyta przy przycisku, czego brakuje w skrzynce.
- Kartą jest w komputerze obszar programu i zakładek, a w telefonie każda ich część poza paskiem zakładek; klasę `card` daje ekran według układu. Powód: obszar telefonu nie rysuje pudełka.
- W telefonie tekst wiersza „Teraz” dłuższy niż dwie linie kończy się w drugiej wielokropkiem, a czytnik ekranu dostaje go w całości. Powód: wiersz trzyma jedną wysokość (D-334), więc początek tekstu zostaje widoczny i żadna linia nie wychodzi poza ramkę (D-396).
- W telefonie przy przewijaniu trzyma się u góry okna sam pasek zakładek, a nad nim wiersz podróży, która czeka (D-1472); nagłówek, scena z „Teraz / Potem” i wiersz ciała odjeżdżają ze stroną, a „in sight” D-515 znaczy „w nagłówku, nie za „⋯””. Powód: treść zakładki dostaje wysokość okna.
- W telefonie miejsce sceny zabiera boczny odstęp karty sceny, więc scena sięga jej ramki; próg między jej rozmiarami to szerokość okna, przy której miejsce mieści 672 px, liczona z odstępu strony, ramki karty i najszerszego klasycznego paska przewijania, z arytmetyką w komentarzu. Powód: przy 360 px scena 336 × 152 px stoi w karcie cała (D-349).
- Warstwy sceny od dołu: na płótnie niebo; w bezchmurną noc gwiazdy, których rozmycie góry nie obejmuje; dalekie pasy; podłoże; ślady na podłożu; stojące rzeczy i boczne ściany od najdalszych, z cieniami; pasma mgły albo pyłu z pogody; potem, w stałej kolejności i bez sprawdzania głębi, rekwizyty, piec, rysunki tła grupy karmionych tej mapy, a przed nimi sami karmieni, ognisko, stworzenie, w walce obrazy zaklęcia, znaki skutków i znaki zapowiedzi, spotkana postać archetypu, poświata Otuliny i mag (figura z kilku obrazków w jednej płaszczyźnie: w staniu, biegu i śmierci z warstw ciała, tego, co nosi, i broni w ręce, a w ruchu z opisu z części figury, D-711, z rzeczą albo bronią w ręce jako jednym z nich; połówki broni, która pękła, i broń w locie rzutu leżą za figurą, a poświata pod wszystkimi, także pod nimi i pod dalszą ręką), a nad magiem kurz po nieudanym zbieraniu; nad nimi ziarna śniegu albo pyłu; na tak narysowanym obrazie poświata jasnych miejsc i rozmycie góry, dalej ciepło albo złoto, chłodna warstwa po śmierci z zimna, szron i drobinki światła; nad płótnem, jako elementy strony, lot ikony, plakietki odkrycia i plakietka nad głową. Mgła, która gęstnieje z odległością, i zamglenie dalekich pasów należą do rysowania krajobrazu, a drżenie gorącego powietrza rusza tylko krajobrazem. Powód: ciepło i złoto barwią to, co pod nimi, a szron, drobinki i plakietki zostają na własnych kolorach (D-315, D-320, D-322); żadne drzewo ani skała nie zasłania figury, ognia ani rekwizytu (D-622); gwiazda to jeden jasny piksel sceny i rozmyta byłaby szarym krążkiem (D-1300); ręce maga sięgają w rekwizyt i zasłoniłyby kurz, który stoi przy nim (D-366).
- Walkę scena pokazuje turami, które zachodzą, ruchami obu stron: postaci z opisu (`src/browser/sim/data/movements-fight.ts`), stworzenia z klatek jego arkuszy (`src/browser/sim/data/creature-movements.ts`), z obrazami zaklęć i znakami skutków, które trwają przez tury albo do końca walki (`src/browser/sim/data/fight-effects.ts`), tymi samymi po mocy zaklętej broni, od chwili trafienia i bez błysku. Runda to dwie tury, a w każdej widać czynność jednej strony razem z reakcją drugiej, pod zapowiedzią, która stoi przez obie (D-831): wilk uskakuje w pozie swojego krążenia, niedźwiedź oddaje w turze postaci ruchem ciosu łapą, przy nieudanym uniku postaci ona skacze i obrywa, a przy nieudanym uniku wilka wilk po prostu przyjmuje cios. Postać trzyma rzecz, którą uderza, rzuca albo opatruje ranę, a rzucona broń leci z ręki do stworzenia. Co zajmuje turę, ile trwa i co widać przy krótkim czasie, mówią D-830–D-833. Powód: walka pokazuje, co robi program (D-830).
- Znaki rundy stoją nad głową stworzenia, ponad miejscem gwiazd straconej tury: znak ciosu, a póki obrona może jeszcze paść, obok niego znak obrony (D-1243), o 2 px sceny dalej, oba wyśrodkowane razem tam, gdzie stoi sam znak ciosu. Powód: gwiazdy zajmują całą szerokość głowy, a znaki nie mogą ich zasłaniać (D-833).
- Kamera w walce pokazuje mniejszy prostokąt kadru, powiększony 1,28 raza na cały obraz, więc wszystko w scenie rośnie o tyle samo; dolna krawędź prostokąta leży na dolnej krawędzi kadru, a jego środek na środku między obiema stronami, w granicach kadru. Każdy ruch kamery trwa 400 ms czasu rzeczywistego w każdym tempie, zaczyna i kończy wolno, rusza od tego, co widać w tej chwili, i stoi w pauzie gracza; na przystanku kamera wraca razem z efektem chwili. Po wczytaniu gry albo powrocie na ekran w trakcie walki stoi od razu blisko, a pod ograniczeniem ruchu zawsze pokazuje cały kadr. Rozmycie góry obrazu i drżenie gorącego powietrza liczą się w liniach płótna, więc dostają pokazywany prostokąt; szron i drobinki światła nie ruszają się z kamerą. Powód: D-835; krajobraz jest sprawdzony dla jednego miejsca kamery (D-622).
- Okno dużej mapy, `src/browser/view/map-card.tsx`, wygląda jak okno „Autorzy grafiki”: ten sam nagłówek, rogi i odstępy; żaden jego bok nie ma stałej długości, a rysunek bierze całe miejsce między nagłówkiem a linią kafelka, która trzyma swoją wysokość także pusta. Powód: rysunek rośnie z oknem przeglądarki i nie skacze pod kursorem, gdy linia się pojawia.
- W podróży to okno nosi nagłówek „Cały odkryty świat” i jest wyraźnie szersze niż wyższe, a nie prawie kwadratowe; kafelek rośnie w nim najwyżej do dwukrotnej wielkości z ramki telefonu. Powód: odkryty świat bywa długi i wąski, a na początku podróży kilka kafelków nie wypełnia całego okna.
- Odległość, „16 kafelków od obozu”, stoi pod rysunkiem „Okolica”, a w oknie i na karcie telefonu „Cały odkryty świat” pod nagłówkiem, wszędzie odmieniona jak w nagłówku ekranu. Legenda kolorów krain stoi tylko przy całym świecie, między rysunkiem a linią kafelka. Powód: mały rysunek zostaje mały, a jego kolory objaśnia okno.
- W układzie komputera karta „Rysunek mapy”, a w podróży „Okolica”, trzyma pod rysunkiem miejsce na najdłuższą linię kafelka tej mapy albo tej podróży, w podróży liczoną ze wszystkich krain, a nie z kafelków odkrytych dotąd; linia stoi cała, a pod krótszą zostaje puste miejsce. W telefonie karta takiego miejsca nie trzyma. Powód: wskazanie innego kafelka nie zmienia wysokości karty i nie przesuwa tabeli kafelków pod nią.
- Strzałka do obozu wychodzi od kafelka postaci w prostym kierunku obozu, w `accent` z obwódką w `tile-hidden`, i nie bierze kursora ani dotknięcia. Stoi na „Okolicy” i w ramce telefonu, nigdy w oknie. Powód: sam `accent` ma wobec kolorów krain mniej niż 3:1, a `tile-hidden` trzyma ten próg (D-42); kafelek pod strzałką da się wskazać, a w oknie obóz zawsze widać.
- Ramka świata w telefonie, `journey-world-frame`, ma stałą wysokość i kafelki stałej wielkości, około ośmiu na szerokość 360 px; cała karta, od nagłówka do linii kafelka, mieści się przy 360 × 740 px pod przyklejonym paskiem zakładek. Powód: ikony są ostre, a liczby dotkniętego kafelka widać bez przewijania.
- Ramka idzie za postacią, dopóki gracz jej nie przesunie; potem pokazuje te same kafelki, także gdy świat rośnie, a stoi w niej „Pokaż postać”. Znowu idzie za postacią po tym przycisku, po „Restart” i po wejściu na ekran albo do zakładki. Powód: krok postaci nie zabiera graczowi miejsca, które ogląda.
- Każdy kafelek da się przesunąć na środek ramki, a wszystkie naraz z niej nie znikają; u kresu przesuwania w górę i w dół palec przewija stronę, a w bok ramka zatrzymuje ruch, bo przeglądarka wzięłaby go za powrót do poprzedniej strony. Przesunięcie nie zaznacza kafelka, a zaznaczenie w tabeli kafelka spoza ramki albo „Okolicy” niczego nie przesuwa: jego liczby podaje linia kafelka. Powód: gracz zawsze dosięga tabeli pod kartą i nie gubi świata.
- Rysunki podróży zmieniają się po kroku od razu, bez animacji. Powód: w tempie 2× rysunek nadąża za minutami.
- Ikona zebranej rzeczy leci między miejscami, w których widać rekwizyt i postać, w swojej wielkości, a plakietki odkrycia stoją w swoich miejscach kadru. Plakietka nad głową stoi tylko przy zwykłym widoku: w walce jej nie ma (D-320), a w powrocie kamery, najwyżej 400 ms, czeka, aż kamera wróci. Powód: idąc za głową, ruszałaby się z kamerą, a stojąc w zwykłym miejscu w czasie powrotu, zasłaniałaby twarz.
- Obraz sceny nie trzęsie się przy ciosach. Powód: cios czyta się z ruchu obu stron (D-833).
- Ciepło passy i złoto ukończenia to jeden krok wykończenia gotowego obrazu w `src/browser/view/stage-finish.ts`, a złoto stoi w miejscu ciepła: kolor to token `--scene-warmth` albo `--scene-gold`, krycie z tokenu idzie liniowo w proporcji siły, a krycie ciepła daje pora dnia; każdy piksel przesuwa odcień wzorem trybu mieszania „color” z CSS i odzyskuje swoją luminancję WCAG, a chłodna warstwa leży nad tym tym samym wzorem, bez przywracania luminancji. Utrata passy prowadzi ciepło równo od tego, jakie stało, a powrót przerwany wyjściem stoi na docelowym. Powód: kolory daje plik tokenów (D-553), a ciepło i złoto nie zmieniają jasności obrazu (D-620).
- Spotkana postać archetypu stoi przy odkryciu obok maga w pierwszej klatce stania, złożona z warstw ciała i ubrania startowego, rysowana przed nim, jak stworzenie, a po „Wznów” odchodzi: biegnie do prawej krawędzi w 300 ms, a pod ograniczeniem ruchu przez ten czas stoi w miejscu i znika; jej klatki patrzą w prawo, więc odbija się ją, gdy patrzy w lewo. Powód: spotkany nie zostaje w scenie po „Wznów” (D-316, D-317).
- Poświata Otuliny to dwa pasma elips z pikseli sceny na siatce klatki maga, rdzeń o 60 % półosi obrzeża, kolor `--scene-otulina-glow`, krycia `--scene-otulina-glow-*`; płótno rysuje ją tuż pod magiem, w świetle i cieple sceny. Powód: piksel poświaty jest pikselem sceny w obu rozmiarach (D-271, D-349); czy się wyróżnia, ocenia wykonawca zmiany (D-415).
- Szron płótno rysuje po wykończeniu obrazu, pod samymi drobinkami światła, na pikselach sceny, w kolorach tokenów `--scene-frost-*`, bez światła, mgły, poświaty i rozmycia, od dwóch pikseli grubości, obrys razem z wypełnieniem (D-372); obrys to piksel, który wypełnienie i kryształki zostawiają przy wewnętrznym brzegu. Zmiana światła, pogody, ciepła, złota, chłodnej warstwy, wykończenia albo krajobrazu, która zmienia to, co leży pod szronem, wymaga nowego pomiaru kolorów w `tests/view/scene-frost-contrast.test.mjs`. Powód: na jasnym tle szron odcina obrys, a na ciemnym wypełnienie, z 3:1 (D-271), a test porównuje tokeny z kolorami zmierzonymi raz.
- Na granicy krain podróży krajobraz, światło i pogoda przenikają w następne, a postać i rzeczy przy niej zostają wyraźne: płótno rysuje cały gotowy obraz raz dla każdej widocznej krainy, z tymi samymi rzeczami w tych samych miejscach, i kładzie jeden na drugim z kryciem, a szron, drobinki i elementy strony raz, nad nimi. Przejście trwa 1,5 s czasu rzeczywistego, zaczyna i kończy wolno i rusza od tego, co widać w tej chwili; kiedy stoi i kiedy kraina jest od razu, mówią D-1490 i D-1491. Liczy je `src/browser/view/scene-passage.ts`. Powód: figura, która przenika z tłem, wygląda, jakby znikała.
- Nieruchomy obrazek krajobrazu rodzaju miejsca mapy, a w podróży krainy kafelka postaci, stoi w miejscu sceny, dopóki płótno jej nie rysuje, i pauza go nie szarzy. Pokazuje układ pierwszej mapy tego rodzaju, w pełnym świetle dnia, bez pory, pogody, rekwizytów, ogniska i pieca (D-551), a składa go `scripts/scene-stills.mjs`. Gdy sceny nie da się narysować, pod nim, w osobnym wierszu miejsca sceny, stoi „Nie da się teraz pokazać animacji, ale gra działa dalej.” w `text-secondary` na `panel`, poza częścią ukrytą przed czytnikiem. Powód: obrazek jest ozdobą (D-321), a zdanie czytnik ma przeczytać (D-551, D-552).
- Szarość pauzy to jeden filtr CSS na elemencie, który trzyma płótno i elementy strony, więc obejmuje plakietkę nad głową; szarość martwego maga i wygasłego ogniska płótno nakłada na same ich obrazki, przed światłem. Powód: pauza zatrzymuje całą scenę, a śmierć i wygaśnięcie dotyczą jednej rzeczy (D-316, D-322).
- Zbieranie każdego zasobu to ruch z opisu w `src/browser/sim/data/movements-gathering.ts`, który zasoby mogą dzielić, wspólny dla „Zbierz” i „Obchodu”, a jako obraz pod ograniczeniem ruchu wskazuje ten, po którym widać, co postać robi. Powód: pod ograniczeniem ruchu postać stoi na tym jednym obrazie (D-317, D-364).
- Każda czynność poza walką i zbieraniem ma w `src/browser/sim/data/movements-doings.ts`, a otwierana przez gałąź bez liczby w `src/browser/sim/data/movements-branches.ts`, a oba gotowania i oprawianie w `src/browser/sim/data/movements-cooking.ts`, wiersz z ruchem, który może dzielić z inną czynnością, tak jak rzecz w ręce z `src/browser/sim/data/things-doings.ts` (D-720); „Idź”, „Idź — ognisko”, „Idź — piec”, „Idź — podopieczni” i „Idź — obóz” idą zwykłym krokiem bez rzeczy czynności w ręce. Broń postaci jest w ręce w każdym ruchu, którego dane mówią `weaponHand: "free"`, nigdy nie zasłania twarzy ani brody, a na obrazie pod ograniczeniem ruchu widać co najmniej połowę jej rysunku, poza dwiema ostatnimi klatkami umierania rzemieślnika, w których głowa leży przed ręką z bronią (D-540, D-832). Nowy ruch różni się od innych całym ciałem, a obraz pod ograniczeniem ruchu pokazuje rzecz, jeśli jest w ręce. Rzecz, która ma wyglądać na świecącą, nie daje światła, a iskry i płomienie w ręce błyskają najwyżej trzy razy na sekundę. Powód: w telefonie same dłonie mają kilka pikseli.
- Arkusze i położenie stworzenia scena bierze z jego identyfikatora w danych i obniża klatkę o `SCENE_FIGHT.sink`. Powód: łapy niedźwiedzia i lisa stoją nad dołem klatki.
- Efekt chwili, w której czas stoi, liczy się z czasu tej chwili, a ostatni obraz to ten sam opis bez efektu; chwilę czyta się ze zdarzeń wywołania (D-04), a o końcu efektu gospodarz sceny mówi ekranowi po zegarze, bez rysowania klatek. Powód: scena narysowana od nowa i pod ograniczeniem ruchu stoi od razu na ostatnim obrazie.
- Karty wiersza ciała stoją w parach, temperatura z sytością i zdrowie z energią natury: w komputerze w jednej linii po równo, w telefonie dwie linie po dwie. U postaci bez energii natury poza walką karty są trzy: w komputerze w jednej linii po równo, w telefonie temperatura z sytością w parze, a zdrowie samo pod nimi, na całą szerokość wiersza; każda para bierze tyle szerokości, ile ma kart. W minutach walki postać, która walczy wytrzymałością, ma czwartą kartę, „Wytrzymałość”, w parze za zdrowiem (D-1264), a gdy karta znika z walką, fokus z niej przechodzi na zdrowie. Powód: tak rysuje makieta; zdrowie samo w parze połowy wiersza nie bierze (D-178, D-509).
- W minutach walki pod wierszem ciała stoi wiersz stworzenia (D-1264): jedna karta na `panel` w ramce `divider`, ikona i nazwa, a pod nimi zdrowie i, gdy stworzenie ma obronę, wytrzymałość, w obu układach w dwóch równych kolumnach z odstępem `--space-xl`; pasek zdrowia w `positive`, wytrzymałości w `text-strong`. To wartości, nie przyciski. Powód: karta czyta się jako stworzenia, a komórki nad nią jako postaci, a liczba nie zlewa się z nazwą następnej wartości.
- Strefy skali temperatury rozdziela przerwa `--frame-width`, a kreska ma jasny środek `--bar-width` między bokami `--frame-width`; liczby skali stoją w `temperatureZones`. Powód: cała ciemna kreska wyglądałaby jak jeszcze jedna przerwa (D-509).
- Alarm znaczą klasy `alarm`, `note-danger` i na skali `holds-marker`; pasek i kreska zmieniają się płynnie, a przy pierwszym rysowaniu i pod ograniczeniem ruchu od razu. Powód: wiersz nie skacze przy odczytach.
- Ramkę komórki temperatury znaczą `frame-warming` i `frame-cooling`, w grubości ramki przycisku, bez ruchu. Powód: obwódka fokusu jest grubsza i odsunięta (D-47).
- Objaśnienie to akapit przepływu w `text-secondary` w rozmiarze szczegółu, ze słowami z `bodyExplanation`; które stoi otwarte, jest stanem komponentu, nie gry ani zapisu, z `aria-expanded`. Powód: stan widoku żyje w jego komponencie (D-407).
- Napis ciosu stoi nieruchomo w prawym dolnym rogu karty zdrowia, pod paskiem, w `danger`, i tylko gaśnie. Powód: unoszący się zasłoniłby koniec paska albo wszedł na sąsiada (D-396).
- Ruch wiersza daje sam CSS: TypeScript znaczy `data-standing` i `data-blow`, a ograniczenie ruchu czyta reguła `@media (prefers-reduced-motion: …)`. Powód: D-04 pozwala czytać to ustawienie w TypeScripcie tylko scenie i obrazowi obozu w Siedzibie.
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
- Układ telefonu świata — karty z otwartym objaśnieniem i napisem ciosu, wiersz stworzenia, plakietki plecaka i wyposażenia, wartości karmionych — sprawdza przy 360 px pomiar `.claude/skills/loop2-play/SKILL.md`. Powód: jsdom układu telefonu nie stosuje.
- Na każdej mapie z nocą, także dodanej później, postać i jej ruch są czytelne na telefonie; agent sprawdza to na zrzucie w szerokości telefonu. Powód: noc zaciemnia scenę, a telefon pokazuje ją mniejszą (D-349); żaden test tego nie sprawdza.
- Śnieg pada — „prószy śnieg”, „gęsty śnieg” albo „zawieja” — i leży tylko na mapie, na której jest najwyżej 0 °C, także na mapie dodanej później; leży na każdym rodzaju miejsca z tabeli niżej oprócz Pustkowia, Legowiska i Martwej strefy. Powód: obraz pokazuje to, co dzieje się w grze, a w cieple śnieg topnieje (D-1029).
- Każdy układ krajobrazu zostawia miejsce na osiem rekwizytów, po jednym na surowiec, w kolumnach 16–319 i liniach 122–151 kadru: nie wchodzi w nie nic, co stoi, ani daleki pas, a ślady leżące płasko mogą; na mapie stoi naraz najwyżej sześć rekwizytów. Krajobraz, który nie pomieści ośmiu bez utraty tego, co pokazuje jego rodzaj, nie jest dla nich rysowany od nowa: jego układ, z zajętymi kolumnami i liczbą miejsc, stoi w liście `ROOM_EXCEPTIONS` w `tests/view/layout-rules.mjs`, a pozostałe reguły układu dalej spełnia. Powód: zasłonięty rekwizyt to rzecz, której zbierania gracz nie widzi (D-622).
- Układ mapy z piecem zostawia też wolne miejsce, w którym scena rysuje piec (`SCENE_FURNACE` w `src/browser/sim/data/scene.ts`): żadna stojąca rzecz ani ściana go nie zasłania, a daleki pas może za nim stać. Powód: piec mówi, czy się pali, więc musi być widać jego obraz (D-622).
- Układ mapy z karmionymi (D-1090) zostawia też wolne miejsce, w którym scena ich rysuje: żadna stojąca rzecz ani ściana go nie zasłania, a daleki pas może za nim stać. Powód: karmieni to cel mapy, więc muszą być widać (D-622).
- Wartości karmionych (D-311) stoją obok siebie w kolumnach równej szerokości, w obu układach, pod wierszem ciała: imię w `text-strong`, „sytość {n} %” i potrawa z minutami, ta w `text-secondary`; u głodnego liczba i słowo „głoduje” w `danger`. Nie są przyciskami. Mapa bez karmionych nie ma tego wiersza. Powód: cel mapy stoi na ich sytości, więc czyta się go obok potrzeb postaci, a głód znaczy się jak u niej, nie samym kolorem (D-39).
- Ekran podróży ma linię o wprawie tam, gdzie ekran przejścia ma „Wprawa w tym przejściu: …”: przed pierwszą policzoną czynnością „Wprawa dopiero dalej niż 18 kafelków od obozu.” (przy progu 0 nic), potem „Wprawa w tej podróży: …” tylko z tym, co powrót wypłaci. Zostaje po końcu podróży, także po śmierci, do „Restart” albo „Zakończ”. Powód: zdanie o progu mówi, co trzeba zrobić, a zdanie o wprawie, co już jest (D-201, D-1530).
- Okno końca podróży: po powrocie linia „Wprawa: …” za linią o łupie, a gdy nic się nie policzyło, „Bez wprawy: liczy się tylko to, co postać zrobi dalej niż 18 kafelków od obozu.” (przy progu 0 „poza obozem”), obie w `text-secondary`; po śmierci linii o wprawie nie ma. Do „Najdalej w tej podróży: …” dopisuje się „ · nowy rekord powrotu” albo, po śmierci, „ · nowy rekord”. Powód: okno mówi, co podróż dała i czemu nic nie dała, tak samo po odświeżeniu strony (D-1533, D-368).

Co pokazuje każdy z dwunastu rodzajów miejsc i na jakim podłożu stoi (D-314). Powód: poprawka krajobrazu bez tego opisu postawiłaby na Pustkowiu śnieg.

| Rodzaj miejsca | Co widać | Podłoże |
| --- | --- | --- |
| Skraj lasu | rzadkie młode drzewa po jednej stronie, po drugiej otwarta łąka i niska linia lasu daleko | śnieg w łatach, spod niego sucha trawa |
| Las | drzewa paczki ustawione w głąb | śnieg |
| Głębszy las | grube pnie ucięte górną krawędzią kadru, za nimi ciemna ściana świerków | śnieg |
| Wataha | wydeptana polana, wielki głaz, kości i ślady łap | śnieg zadeptany |
| Wyręb | pniaki, leżące kłody i stos drewna, prześwit, ściana lasu daleko | śnieg z trocinami |
| Matecznik | powalone drzewa, wielkie wykroty z korzeniami, ciemna jama pod jednym z nich | śnieg i ciemna ściółka |
| Jar | strome ściany po obu stronach, zwisające korzenie, wąski pas nieba, zamarznięty strumień | śnieg na dnie, ściany z gołej ziemi |
| Pustkowie | pusty, płaski horyzont, pojedyncze suche drzewa | sucha rdzawa ziemia ze szronem, bez śniegu |
| Legowisko | skalny występ z ciemnym wejściem do jaskini, kości | sucha rdzawa ziemia ze szronem |
| Martwa strefa | zwęglone pnie, szczeliny w ziemi | spękana popielata ziemia, ani śladu śniegu i szronu |
| Zbocze | stok wznoszący się w tle, skały i karłowate sosny | śnieg z wystającą skałą |
| Grań | wąski grzbiet, za nim przepaść i dalekie szczyty, żadnych drzew | goła skała, lód i nawiany śnieg |

### The list of accounts

- **Decision:** D-410 · D-411 · D-281 · D-280 · D-402 · D-507 · D-44 · D-39 · D-40 · D-325
- **Invariant:** none
- **Good:** Potwierdzenie „Zablokuj” pod wierszem, z „Tak, zablokuj” i „Wróć”.
- **Bad:** „Zablokuj” przy koncie z rolą właściciela.

Pliki: `src/browser/view/accounts-screen.tsx` z `src/browser/accounts-screen.css` — wiersz konta i potwierdzenie, którego rząd i zdanie rysuje wspólny z Siedzibą `src/browser/confirm-row.css`; `src/browser/view/accounts-entry.ts` — stan odczytu, operacji i potwierdzenia, wzór dla nowego ekranu.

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
z pliku tokenów.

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
