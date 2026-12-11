# Coding guidelines — saved-game

- **Discipline:** coding
- **Applies to:** simulation

## When to read

Przed dodaniem lub zmianą pliku w `src/browser/sim/`, który zamienia stan gry
na dokument zapisu albo dokument pobrany z serwera lub zachowany w pamięci
strony po zapisie, który nie zastał sesji, na stan gry lub odmowę.
Taki plik czytaj według tych wytycznych zamiast `guidelines/coding-simulation-module.md`.
Czytaj również ogólne wytyczne kodowania.

## Files of this kind

| File | Status | Decision |
|---|---|---|
| `src/browser/sim/saved-game.ts` | exemplar | D-213 |

## Rules

### Izolacja symulacji

- **Decision:** D-04 · D-213
- **Invariant:** simulation-isolation
- **Good:** Wczytanie dostaje dokument jako argument i oddaje wynik, nie sięgając poza symulację.
- **Bad:** Wczytanie odczytuje czas systemowy albo importuje plik widoku.

Importuj wyłącznie pliki symulacji. Korzystaj z obiektów języka JavaScript,
bez strony, timerów, czasu systemowego i obiektów środowiska uruchomienia.
Wczytanie nie przyjmuje czasu, który minął od zapisu: żaden czas rzeczywisty
ani czas nieobecności nie wchodzi do wczytanego stanu gry.

```good simulation-isolation src/browser/sim/guideline-saved-time.ts
export function loadedMinute(document: { minute: number }): number {
  return document.minute;
}
```

```bad simulation-isolation src/browser/sim/guideline-saved-time.ts
export function loadedMinute(document: { minute: number }): number {
  return document.minute + Date.now();
}
```

### Niezmienione argumenty

- **Decision:** D-04 · D-213
- **Invariant:** simulation-inputs
- **Good:** Wczytanie i zapis tworzą wynik, który nie dzieli z argumentem żadnej wartości do późniejszej zmiany.
- **Bad:** Wczytanie zapisuje do przekazanego dokumentu albo oddaje jego wewnętrzny obiekt.

Nie zmieniaj przekazanego dokumentu ani stanu gry ani wartości osiągalnych
z nich. Wynik zapisu i wczytania buduj z nowych wartości, aby późniejsza zmiana
stanu nie zmieniła dokumentu, a zmiana dokumentu nie zmieniła stanu.

```good simulation-inputs src/browser/sim/guideline-saved-copy.ts
export function copyDocument(document: { items: number[] }): { items: number[] } {
  return { items: [...document.items] };
}
```

```bad simulation-inputs src/browser/sim/guideline-saved-copy.ts
export function copyDocument(document: { items: number[] }): { items: number[] } {
  document.items.sort();
  return document;
}
```

### Odmowa zamiast wyjątku

- **Decision:** D-213 · D-206
- **Invariant:** save-version
- **Good:** Spreparowany dokument bieżącej wersji dostaje odmowę z powodem `shape`, a dokument innej wersji powód `version`.
- **Bad:** Wczytanie rzuca wyjątek na nieoczekiwanym kształcie, uzupełnia brakujący klucz, zamiast odmówić, albo odpowiada odmową na błąd własnego kodu.

Funkcja wczytująca przyjmuje wartość `unknown` i oddaje stan gry albo odmowę
z jednym z powodów `version`, `archetype`, `shape`; żadna wartość, jaką może
zawierać dokument, nie powoduje wyjątku. Kolejność
powodów: wartość bez całkowitej `version` to `shape`, inna wersja niż bieżąca to
`version`, postać o archetypie spoza danych to `archetype`, a wszystko, czego nie
dopuszczają typy stanu gry, listy zamknięte i dane, to `shape`. Czytaj dokument
ściśle: każdy klucz obecny i żaden obcy, tylko własne klucze, liczby o zakresie
swojego typu, identyfikatory z danych, odwołania, za którymi idzie symulacja,
i brak luk w listach. Brakujących kluczy nie uzupełniaj. Wolno odmówić
więcej, niewolno mniej. Przy błędzie nie zwracaj części stanu.

Błąd kodu nie jest odmową. Wczytanie zamienia na odmowę tylko własne przerwanie
czytania i odmowę sprawdzenia programów, a każdy inny błąd oddaje wywołującemu
jako wyjątek. Zapis zostaje wtedy nietknięty, na serwerze i w pamięci strony;
widok zapisuje błąd w konsoli bez jego treści i pokazuje zdanie z D-96.

### Wersja podnoszona razem z kształtem

- **Decision:** D-206 · D-213 · D-369 · D-144 · D-494
- **Invariant:** save-version
- **Good:** Zmiana `GameState` albo typu, do którego prowadzi, podnosi stałą wersji, a dokument zapisany w teście ma nową wersję i nowy kształt.
- **Bad:** Zmiana kształtu stanu gry zostawia wersję bez zmian albo przepisuje dokument w teście bez podniesienia wersji.

Wersja kształtu stoi w stałej `SAVED_GAME_VERSION` obok funkcji wczytującej
i zapisującej. Podnieś ją przy każdej zmianie kształtu: typu `GameState` albo
typu, do którego prowadzi, przedmiotów z danych, które wylicza `Backpack`, oraz miejsc wyposażenia z danych, które wylicza `Gear` (także liczby kieszeni). Podnosi ją także dodanie albo usunięcie zwykłej czynności z danych, choć zmiana danych niżej wersji sama nie podnosi: rodzaj zwykłej czynności jest kluczem liczników `minutesByAction` w rekordzie ręcznego przebiegu, a ścisłe wczytanie odmawia dokumentowi z innym zestawem kluczy.
Podnosi ją także zmiana, po której stary dokument, choć jego klucze się zgadzają, opisuje grę, jakiej reguły już nie robią, bo stary zapis nigdy nie dostałby czegoś nowego (na przykład nowe drzewo umiejętności wchodzi do Zrozumienia dopiero w minucie gry, w której odkryto jego pierwszą czynność, więc zapis z tą czynnością już odkrytą nigdy by go nie dostał).
Test zapisanego dokumentu bieżącej wersji (`tests/sim/saved-game.test.mjs`)
wypełnia każdą gałąź opcjonalną, sprawdza, że dokument wczytuje się w opisany
stan gry, i że stała jest równa wersji zapisanej obok. Zmiana kształtu każe
ścisłemu wczytaniu odmówić temu dokumentowi, więc test czerwienieje. Dokument
w teście przepisz tylko razem z podniesieniem wersji; poprzednie dokumenty
zostają w teście i każdy jest odrzucany jako inna wersja. Przegląd sprawdza
tę parę. Test nie podnosi wersji sam: podniesienie jest decyzją autora zmiany.
Dokument w teście wolno przepisać bez podniesienia wersji tylko wtedy, gdy
żaden zapis stanu gry bieżącej wersji nie istnieje nigdzie, bo zmiana jeszcze
nie trafiła na żaden serwer; komentarz nad dokumentem w teście mówi o tym
wyjątku.

Wczytanie sprawdza też wobec danych: dopuszczalne tempa, szerokość i wysokość
planszy każdej mapy (liczbę pól), identyfikatory map, zasobów, przedmiotów,
stworzeń, rodzajów działań i warunków, umiejętności postaci i gałęzi ich
drzew, identyfikatory podpowiedzi samouczka, górną granicę energii natury,
pojemność skrzyni, wysokość plecaka postaci przebiegu mapy (D-64), liczbę użyć
wskrzeszenia drużyny (zużytych użyć nie może być więcej, także w rozliczeniu
śmierci, która zużyła użycie), predyspozycje
archetypu postaci, liczbę cen każdej gałęzi (najwyższą rangę), progi
wprawy, od których zależą punkty do wydania na rangi, rangę gałęzi tylko od poziomu jej rzędu, do którego sięga wprawa tego samego rekordu (D-494), oraz granicę ciosów
każdej broni liczonej w sztukach (dziś patyka): licznik ciosów postaci, postaci przebiegu i wyniku walki jest mniejszy od
granicy, jaką dają ciosy z danych broni, bez rang „Mocne wiązanie”, które
działają przy wytworzeniu egzemplarza (D-145, D-473), więc obniżenie ciosów broni w danych odrzuca zapis, którego
licznik stoi na nowej granicy albo nad nią. Broń trzymana egzemplarzami nie ma licznika. Wysokość plecaka licz funkcją `backpackCap` z cech i wyposażenia postaci przebiegu mapy, nie z samej cechy `carryingCapacity`: nie mogą jej przekraczać sztuki plecaka tej postaci, wszystkie przedmioty razem, ani w przebiegu ręcznym, ani w przebiegu pętli zarobkowej, sztuki plecaka wyniku walki (licz jego wysokość z cech tej postaci i z wyposażenia, które trzyma sam wynik) ani to, z czym postać weszła w przebieg ręczny, a dokument, w którym któraś z tych liczb ją przekracza, dostaje `shape`. Zużycie każdego egzemplarza, także ubrania, tarczy i narzędzia, stoi przy nim i wczytanie sprawdza, że jest liczbą całkowitą od 0 i mniejszą od liczby, na której ten egzemplarz pęka (ciosów broni i tarczy, minut ubrania, użyć narzędzia), bo zużycie równe tej liczbie albo wyższe oznacza egzemplarz już pęknięty. Liczba egzemplarzy każdego rodzaju trzymanego egzemplarzami musi być równa liczbie jego egzemplarzy w każdym miejscu, w którym stoją (skrzynce, plecaku przebiegu, plecaku wyniku walki i wyposażeniu), a każde miejsce wyposażenia, także z ubraniem i tarczą, trzyma egzemplarz wtedy i tylko wtedy, gdy nazywa rodzaj trzymany egzemplarzami, i jest to egzemplarz tego rodzaju; inaczej dokument jest odrzucany jako `shape`. Wczytanie czyta liczby egzemplarza według jego rodzaju, dokładnie te, które rodzaj nazywa: obrażenia i ciosy broni, izolację i minuty ubrania, redukcję i ciosy tarczy, skrócenie czynności i użycia narzędzia (D-469, D-471). Z przedziałem, z którego losuje je wytworzenie, ich nie porównuje: sprawdza tylko zakres ich typu, liczbę całkowitą od najmniejszej wartości danej liczby (obrażenia i redukcja od 0, ciosy, minuty, użycia i skrócenie narzędzia od 1, izolacja, w pełnych procentach, od 0 i najwyżej 100, D-58), bo zmiana szerokości przedziału albo premii w danych odrzuciłaby egzemplarze, które gra sama zrobiła (D-472, D-386). Otulina przebiegu mapy i wyniku walki jest nieobecna albo jedną z dwóch postaci, każdą z własnym kluczem, a wczytanie sprawdza ją wobec umiejętności postaci przebiegu mapy, bo przebieg trzyma umiejętności postaci z początku przebiegu (D-200): pozostałe pełne minuty, od 1 do tylu, ile daje „Otul” tej postaci — minuty z danych i z każdej rangi „Dłuższa otulina” i „Trwała otulina”, którą kupiła (bez rang 60, z dwiema rangami „Dłuższej otuliny” 100, a z nimi i z „Trwałą otuliną” 130) — albo pozostałe ciosy, tylko u postaci, która kupiła „Druga skóra”, od 1 do jej ciosów (dziś 3); liczba spoza tego zakresu, ułamkowa albo nieskończona, ciosy postaci, która „Drugiej skóry” nie kupiła, postać spoza listy, klucz obcy i brak klucza dają `shape` (D-58, D-386). Wynik walki jest jednym z wyników zamkniętej listy, także ucieczką Podmuchem (`characterFled`, D-146); tura utracona przez stworzenie (`lost`) niesie sam swój rodzaj i stoi tylko w starciu, w którym postać rzuciła „Zawierucha”, bo ona odbiera stworzeniu tury (D-140); obrażenia czynności postaci w turze „Podmuch” albo „Zawierucha” są równe 0, jak w turze „Załóż” i „Ucisk”, a inne dają `shape` (D-144); obrażenia „Odskocz” powyżej 0 wymagają kupionej rangi „Kontra” w umiejętnościach postaci przebiegu mapy, której tura to jest, bez porównania z liczbą rang (D-144); energia natury wyniku jest liczbą od 0 do górnej granicy energii natury z danych, włącznie z nią. Kolejność tur z postacią pierwszą (`characterFirst`) jest wartością logiczną, prawdziwą tylko u postaci, która kupiła „Rozbłysk” w umiejętności, której mapa przebiegu nie wygasza, a tura bez czynności stworzenia stoi tylko jako ostatnia tura wyniku `creatureDefeated` albo `characterFled`, z czynnością postaci (D-140). Zmiana którejś
z tych rzeczy nie podnosi wersji sama (poza dodaniem albo usunięciem zwykłej czynności i poza zmianą, po której stary dokument opisuje grę, jakiej reguły już nie robią; te ją podnoszą), ale dokumenty bieżącej wersji, które
jej już nie spełniają, są odrzucane jako uszkodzone (powód `shape`, zdanie
„Zapis był uszkodzony i nie dał się wczytać. Zaczynasz od nowa.”), nie jako
inna wersja.

W przebiegu mapy na mapie, której dane wygaszają umiejętności (D-120),
wczytanie odmawia jako `shape` tego, co daje tam tylko wygaszona umiejętność:
Otuliny, gdy mapa wygasza „Otul”; trwającej czynności, której na tej mapie nie
zaczyna żaden wybór, także „Dorzuć”, gdy mapa wygasza zapalanie ogniska; tury
walki z wygaszoną czynnością postaci; wyniku `characterFled`, gdy mapa wygasza
każdą czynność kończącą starcie ucieczką; ogniska z minutami palenia i płonącego
przedmiotu, których nie ma czym tam zapalić; minut policzonych w rekordzie
ręcznego przebiegu na wygaszoną czynność; i wprawy w wygaszonej umiejętności,
zebranej w przebiegu, w wyniku walki albo w pętli zarobkowej na tej mapie.
Niezapalone ognisko, które postać tam zbudowała, i umiejętności z rangami,
z którymi postać weszła, zostają, wygaszone także. Czy czynność jest wygaszona,
wczytanie sądzi po parze czasownika i celu (`suppressedPair`), jak repertuar,
więc para, którą rośnie też niewygaszona umiejętność, przechodzi (D-386). Lista
wygaszonych umiejętności stoi w danych mapy, więc jej zmiana, jak zmiana innej
z tych rzeczy, sama wersji nie podnosi.

## Examples

### Ścisłe wczytanie

`src/browser/sim/saved-game.ts` czyta dokument przez małe funkcje, które
każdą wartość sprawdzają i zwracają nową: `fields` wymaga dokładnie podanych
własnych kluczy, `list` listy bez luk, `oneOf` klucza listy zamkniętej danych,
a `finite`, `integer` i `count` liczby o swoim zakresie. Program czyta sprawdzenie programów
z `programs.ts`; jego odmowę, `ProgramCheckError`, `program` zamienia na odmowę
tego pliku, a komunikat tej odmowy nie zamienia obiektu na tekst, bo obiekt
z dokumentu może tego odmówić. Każda odmowa przerywa czytanie wyjątkiem
`Refused`, własnym tego pliku, który łapie jedna funkcja eksportowana,
`loadSavedGame`, i zamienia na
`{ ok: false, reason }`. Dokument z serwera ma obok `version` i `game` klucz
`revision`, którego stan gry nie zawiera; dokument zachowany w pamięci strony
go nie ma, a wczytanie przyjmuje oba.

### Plan wyprawy i skrzynia

Plan wyprawy programu (`tripPlan`, listy `take` i `bring`) czyta sprawdzenie
programów z `programs.ts`, to samo, przez które gra przyjmuje plan od gracza:
każda liczność jest bezpieczną liczbą całkowitą od 1 (D-181), więc gra nie
trzyma liczności, której wczytanie by odmówiło. Zamrożony plan wynoszenia
przebiegu (`bringPlan`) i to, co ukończenie włożyło do skrzyni (`deposited`),
czyta `tripList`: przedmiot z danych, każdy najwyżej raz na liście, liczność
bezpieczna od 1. `deposited` jest `null` dokładnie wtedy, gdy przebieg nie ma ukończenia,
a przy ukończeniu jego pozycje idą w kolejności `bringPlan`, każda najwyżej
w zaplanowanej liczności (D-179, D-189). Skrzynię czyta `chest`: sztuki według
przedmiotu, klucz z liczbą 0 dozwolony, razem nie więcej niż pojemność
skrzyni z danych.

### Umiejętności postaci i wprawa

Umiejętności postaci drużyny i postaci przebiegu czyta `characterSkills`:
tylko umiejętności z predyspozycji archetypu postaci (dla postaci przebiegu
archetyp jej postaci z drużyny), każda z wprawą od 0 i rangami gałęzi
własnego drzewa, ranga od 1 do liczby cen gałęzi i tylko wtedy, gdy wprawa
tej umiejętności sięga poziomu rzędu gałęzi (D-494), kupiona tylko w drzewie,
które zawiera Zrozumienie, i nie więcej wydanych punktów, niż dały osiągnięte
progi wprawy (D-191, D-200). Drzewa Zrozumienia i odkrycia (`trees`) są listą
umiejętności z danych, każda raz (D-195). Wprawę przebiegu i walki czyta
`practice`: klucz umiejętności z danych, wartość od 1, bo działanie dodaje
wprawę po jednej (D-193). Działanie `patrol` (Obchód) przechodzi przez
sprawdzenie programów jak każde działanie reguły i nie jest ruchem na sąsiednie
pole (D-197).

### Przebieg mapy po wczytaniu

Ręczny przebieg mapy, który trwał, wraca zatrzymany, w minucie gry, z tempem
i resztą czasu rzeczywistego dokumentu; zakończony wraca zakończony, z ekranem
po końcu (D-212), z tym, co ukończenie włożyło do skrzyni, i z wprawą przebiegu.
Przebieg pętli zarobkowej nie ma pauzy ani tempa i wraca trwający, bo dokument
z zakończonym przebiegiem pętli to `shape` (D-241). Wczytanie niczego nie posuwa
naprzód: chwilę zapisu bierze z dokumentu, a minuty nieobecności dolicza osobny
krok po wczytaniu (D-247).

## Where in code

- `src/browser/sim/`
- `src/browser/sim/saved-game.ts`
- `tests/sim/saved-game.test.mjs`
