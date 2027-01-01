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
| --- | --- | --- |
| `src/browser/sim/saved-game.ts` | exemplar | D-213 |
| `src/browser/sim/carried-save.ts` | reader | D-206 |
| `src/browser/sim/carried-team.ts` | reader | D-206 |
| `src/browser/sim/carried-programs.ts` | reader | D-206 |
| `src/browser/sim/carried-elements.ts` | reader | D-206 |
| `src/browser/sim/carried-outings.ts` | reader | D-546 |
| `src/browser/sim/carried-closing.ts` | reader | D-546 |
| `src/browser/sim/carried-trees.ts` | reader | D-545 |
| `src/browser/sim/carried-numbers.ts` | reader | D-206 |
| `src/browser/sim/closed-outings.ts` | reader | D-546 |
| `src/browser/sim/completed-understanding.ts` | reader | D-206 |
| `src/browser/sim/kept-copy.ts` | reader | D-546 |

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

- **Decision:** D-213 · D-206 · D-386 · D-992
- **Invariant:** save-version
- **Good:** Dokument bieżącej wersji z obcym kluczem dostaje odmowę z powodem `shape`, dokument innej wersji powód `version`, a dobrze zbudowany dokument ze skrzynią ponad pojemnością z danych wczytuje się taki, jaki jest.
- **Bad:** Wczytanie rzuca wyjątek na nieoczekiwanym kształcie, uzupełnia brakujący klucz, zamiast odmówić, odpowiada odmową na błąd własnego kodu albo odmawia dobrze zbudowanemu dokumentowi za liczbę ponad limitem z danych lub przycina ją do limitu.

Funkcja wczytująca przyjmuje wartość `unknown` i oddaje stan gry albo odmowę
z jednym z powodów `version`, `archetype`, `shape`; żadna wartość, jaką może
zawierać dokument, nie powoduje wyjątku. Kolejność
powodów: wartość bez całkowitej `version` to `shape`, inna wersja niż bieżąca to
`version`, postać o archetypie spoza danych to `archetype`, a dokument poza tym
źle zbudowany to `shape`. Wczytanie odmawia tylko dokumentowi źle zbudowanemu
i czyta go ściśle: każdy klucz obecny i żaden obcy (nieobowiązkowe są tylko
`opposite` w warunku programu, czyli kierunek przeciwny, o wartości `true` (D-376),
`waitForAll` w planie wyprawy programu na mapę,
czyli „Czekaj na komplet”, o wartości `true` (D-179),
`waited` w wierszu raportu, czyli czas czekania pętli na komplet i to, czego
brakowało (D-246),
`waiting` w pętli, czyli czekanie na komplet, obecny dokładnie wtedy, gdy `run`
tej pętli jest `null` (D-241),
`enchantment` na egzemplarzu, `madeHere` na egzemplarzu przebiegu mapy,
`creatureEffects` w rundzie walki, `power` w działaniu postaci w walce, `functions`
razem z `nextFunctionId` w grze, `journey` w grze, czyli podróż, `functions` razem z `baseFunctions` w kopii przebiegu,
`variables` razem z `nextVariableId` w funkcji, `values` w użyciu funkcji i znaki
`thingVariable` i `numberVariable` w regułach funkcji, niżej, `besides` w „Idź”, czyli
dalsze rzeczy tej czynności, D-1230, i `away` w „Wędruj”, czyli „Dalej od obozu”, o wartości `true`, D-375), tylko własne klucze, liczby
o zakresie swojego typu, identyfikatory z danych, odwołania, za którymi idzie
symulacja, brak luk w listach i liczba egzemplarzy równa egzemplarzom w
miejscach, w których stoją. Do budowy dokumentu należy też zgodność pól tego
samego dokumentu między sobą, która nie czyta danych gry — minuta przebiegu
zapisana dwa razy, suma minut na czynności równa minucie przebiegu, najdłuższa
passa nie mniejsza od bieżącej i nie większa od minuty, licznik minut, przez które
karmieni na mapie są najedzeni (D-136), nie większy od minuty, a jego najdłuższy
ciąg nie mniejszy od bieżącego i nie większy od minuty, najdalsze pole podróży
nie bliżej obozu niż to, na którym stoi postać, odległość od obozu walki podróży, która
trwa, równa odległości pola postaci i tej samej walki bez wyniku w `lastCombat`, a ostatniej walki nie większa od najdalszego pola, rekordy postaci (D-1531):
„Najdalej z powrotem” nie dalsze niż „Najdalej”, próg wprawy podróży
(`practiceFrom`) nie dalszy niż „Najdalej” z jej startu (`farthestBefore`),
a „Najdalej” postaci podróży nie bliższe ani niż to z jej startu, ani niż
najdalsze pole tej podróży, liczba ukończonych
przebiegów pętli mniejsza od numeru przebiegu, krok ruchu na pole sąsiednie
postaci, wpłata do skrzyni w granicach planu wynoszenia, ranga tylko w drzewie,
które trzyma Zrozumienie tego dokumentu, archetyp postaci tylko taki, jaki
trzyma to samo Zrozumienie, żar pieca tylko w piecu, który się nie pali, i żar
ogniska, na mapie i w obozie, tylko przy ognisku, które się nie pali — a
dokument, którego pola tak się nie zgadzają, dostaje `shape`, także wtedy, gdy ich zgodność zapisuje regułę gry. Stan dobrze zbudowany, choć niemożliwy według
dzisiejszych reguł i danych gry, wczytanie wczytuje taki, jaki jest: niczego nie
przycina i niczego nie naprawia, bo limitów balansu pilnuje symulacja w chwili
ruchu (D-386). Wyjątkiem jest odmowa stanu, w którym gra nie może iść
dalej, dziś Zrozumienia bez „Zawsze” i „Eksploruj” (D-213)
oraz Zrozumienia bez żadnego archetypu, a obok niego odmowa programu obozowego
z czynnością albo warunkiem spoza list obozu (D-992); kolejny taki
wyjątek wymaga zmiany D-213, nie osądu autora zmiany. Brakujących kluczy nie
uzupełniaj. Przy błędzie nie zwracaj części stanu.

Błąd kodu nie jest odmową. Wczytanie zamienia na odmowę tylko własne przerwanie
czytania i odmowę sprawdzenia programów, a każdy inny błąd oddaje wywołującemu
jako wyjątek. Zapis zostaje wtedy nietknięty, na serwerze i w pamięci strony;
widok zapisuje błąd w konsoli bez jego treści i pokazuje zdanie z D-96.

### Wersja podnoszona razem z kształtem

- **Decision:** D-206 · D-213 · D-369 · D-386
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
w teście przepisz tylko razem z podniesieniem wersji, a wersję, która przestaje
być bieżąca, trzyma w teście jej dokument w całości, z tym, co ma z niego zostać:
wersja od 24 w górę jest przenoszona przez czytnik, a starsza odrzucana jako inna
wersja. Każda wersja od 24 ma taki dokument w `tests/sim/carried-versions.test.mjs`,
a pola zapisu, każde z osobna, sprawdza dla bieżącej wersji
`tests/sim/carried-fields.test.mjs`, a dla każdej starszej od 26 jej własny plik,
`tests/sim/carried-fields-<wersja>.test.mjs`. Przegląd
sprawdza tę parę. Test nie podnosi wersji sam: podniesienie jest decyzją autora zmiany.
Dokument w teście wolno przepisać bez podniesienia wersji tylko wtedy, gdy
żaden zapis stanu gry bieżącej wersji nie istnieje nigdzie, bo zmiana jeszcze
nie trafiła na żaden serwer; komentarz nad dokumentem w teście mówi o tym
wyjątku.

Co robi autor zmiany kształtu zapisu:

1. Podnosi wersję zapisu o jeden i dopisuje nowe pole do pełnego zapisu bieżącej
   wersji w teście (`tests/sim/saved-game.test.mjs`).
2. Mówi, co czytnik robi z nowym polem: przenosi je (i jaką wartość dostaje zapis,
   który go nie ma) albo wymienia je jako pomijane w
   `tests/sim/carried-fields-fixture.mjs`. Bez tego test pól
   (`tests/sim/carried-fields.test.mjs`) nie przechodzi.
3. Gdy usuwa z danych gry czynność, warunek, przedmiot, umiejętność, gałąź, mapę,
   stworzenie albo archetyp, dopisuje w `src/browser/sim/data/former-names.ts` jeden
   wiersz z jej starą nazwą. Gdy ją przemianowuje, dopisuje jeden wiersz „stare →
   nowe”. Każdy nowy identyfikator dopisuje w rejestrze w
   `tests/sim/former-names.test.mjs`.
4. Zapis wersji, która przestaje być bieżąca, zostawia w `tests/sim/carried-versions.test.mjs`
   w całości, z tym, co ma z niego zostać, i zakłada dla tej wersji własny plik testu
   pól, `tests/sim/carried-fields-<wersja>.test.mjs`, na wzór pliku poprzedniej wersji.
   Plik tylko woła `checkFieldsOfVersion` z dokumentem tej wersji: pełne przejście pól
   robi się raz, dla bieżącej wersji, a starsza dokłada same czytania własnego dokumentu,
   więc niczego więcej do niego nie dopisuj. Pełne dokumenty bieżącej wersji
   `checkFieldsOfVersion` sprawdza samo, raz na grupę wersji, w pliku pierwszej sprawdzanej
   wersji grupy.
   Braku pliku pilnuje
   `tests/sim/carried-fields-versions.test.mjs`, który podaje numer wersji.
5. Gdy czytnik ma od teraz traktować dokument inaczej zależnie od wersji, porównuje
   w `src/browser/sim/carried-save.ts` zmienną `version` z liczbą i dopisuje do
   `GROUPS_FROM` w `tests/sim/carried-fields-fixture.mjs` pierwszą wersję czytaną
   inaczej. Bez tego nie przechodzi `tests/sim/carried-version-groups.test.mjs`, który
   podaje brakującą liczbę. Gdy nowa wersja niczego takiego nie wnosi, dochodzi do
   ostatniej grupy i autor niczego nie dopisuje.
6. Samych zmian liczb i nowych gałęzi drzew nie opisuje nigdzie: czytnik sprawdza
   przy najbliższej zmianie wersji, czy kupione stopnie da się dalej mieć. Do tego
   czasu drzewo zostaje takie, jakie jest.

Wobec danych gry wczytanie czyta tylko to, co należy do budowy dokumentu:
identyfikatory map, zasobów, przedmiotów, stworzeń, rodzajów działań
i warunków, umiejętności postaci, gałęzi (każdą pod umiejętnością, do której
drzewa należy), podpowiedzi samouczka i miejsc wyposażenia; cel czynności
w programie, przedmiot, który dane dają tej czynności za cel (D-443), bo
symulacja czyta jego własność; to, czy czynność w toku przesuwa postać, czyli czy
jej wiersz ma `minutes` równe `null`, a ona sama nie jest czynnością walki, bo tylko taka
ma w zapisie kafelek `stepTo`; tempo z zamkniętej
listy, liczbę pól planszy każdej mapy i kafelek jej pieca, za którymi idzie
symulacja, więc przebieg mapy ma `furnace` równe `null` dokładnie na mapie,
której dane nie stawiają pieca (D-993); karmionych, których dają dane mapy
(D-1090), więc przebieg mapy ma `fed` równe `null` dokładnie na mapie bez nich,
a na mapie z nimi tyle pozycji, ilu ich dają dane, każdą na miejscu jednego z nich
w kolejności danych, bez jego nazwy, z sytością od 0 i działającą potrawą; przedmiot
w miejscu wyposażenia, do którego pasuje, bo symulacja czyta przedmiot miejsca
jako rodzaj tego miejsca (D-456); egzemplarz tylko rodzaju trzymanego
egzemplarzami, z dokładnie tymi liczbami, które jego rodzaj nazywa (D-469,
D-471), każda w zakresie swojego typu (obrażenia i redukcja od 0, ciosy,
minuty i użycia od 1, skrócenie narzędzia od 0, izolacja, w pełnych procentach, od 0
i najwyżej 100, D-58; narzędzie, któremu dane nie dają skrócenia, nie nazywa tej
liczby, a liczbę ustaloną wczytanie czyta jak każdą inną, bez porównania z danymi), i ze zużyciem od 0 i mniejszym od jego własnej liczby, na
której pęka (ciosów broni, tarczy i zbroi, minut ubrania, użyć narzędzia), bo zużycie
równe tej liczbie oznacza egzemplarz już pęknięty. Liczba egzemplarzy każdego
rodzaju trzymanego egzemplarzami jest równa liczbie jego egzemplarzy w każdym
miejscu, w którym stoją (skrzynce, plecaku przebiegu, plecaku wyniku walki
i wyposażeniu), a każde miejsce wyposażenia trzyma egzemplarz wtedy i tylko
wtedy, gdy nazywa rodzaj trzymany egzemplarzami, i jest to egzemplarz tego
rodzaju; inaczej dokument dostaje `shape`.

Egzemplarz w każdym miejscu może nieść zaklęcie (D-791): klucz `enchantment`
nieobecny, czyli egzemplarz niezaklęty, albo z dokładnie dwoma kluczami —
`kind`, mocą z `src/browser/sim/data/enchanting.ts`, która wchodzi w ten rodzaj
rzeczy (płomyk, żar i szron w broń trzymaną egzemplarzami, ciepło w ubranie), i
`value`, liczbą całkowitą od 1. Czytnik zapisów poprzednich wersji przenosi
zaklęcie z egzemplarzem, a złe zaklęcie zabiera ten jeden egzemplarz.

Egzemplarz przebiegu mapy — w plecaku i wyposażeniu przebiegu oraz wyniku walki —
może nieść znak zrobienia na tej mapie (D-136): klucz `madeHere` nieobecny albo
`true`. W skrzynce i u postaci drużyny jest kluczem obcym. Liczby
`madeHereCounts` przebiegu dotyczą tylko przedmiotów liczonych sztukami,
zrobionych albo wydobytych na tej mapie (sznur, ruda), a każda jest od 1
i najwyżej taka, ile sztuk tego przedmiotu trzyma plecak przebiegu. Czy mapa
o przedmiot prosi, wczytanie nie sprawdza (D-213).

Rundę walki w zapisie wyniku walki czyta `exchange`: miejsce zapowiedzianego ciosu
(`announced`, `null` w turze, którą stworzenie traci), to, czy stworzenie miało siły na
obronę (`defends`), działanie postaci z odpowiedzią stworzenia (`reaction`), turę
stworzenia z obroną postaci (`defence`) i siły obu stron po turze postaci, po turze
stworzenia i na końcu rundy (`strengths`). Wczytanie porównuje pola tego zapisu
między sobą, a z danymi gry tylko czynność, po której stoi odpowiedź stworzenia (D-213):

- tura stracona nie ma zapowiedzi ani obrony stworzenia, a cios stoi tylko tam, gdzie
  stworzenie go zapowiedziało; miejsca zapowiedzianego ciosu wczytanie nie porównuje
  z kolejnością ciosów w danych;
- odpowiedź stworzenia (`reaction`) stoi tylko w rundzie, w której miało ono siły na
  obronę, i tylko po czynności, którą dane gry wymieniają: taka, przed którą broni się
  któreś stworzenie (`defence.against`), albo czynność gałęzi, która zabiera stworzeniu
  siły obrony (`drainsDefence`);
- działanie chybione (`missed`) ma unik stworzenia z `avoided` równym `true`, a nie ma
  obrażeń, `power` ani pękniętej broni;
- kontratak nie dodaje postaci zdrowia; jego obrażenia mogą być większe niż zdrowie, które
  zastał, i zostawia wtedy 0;
- cios chybiony ma unik postaci z `avoided` równym `true`, nie ma obrażeń i zostawia zdrowie
  postaci takie, jakie było; unik nieudany nie zadaje obrażeń z „Kontry”;
- żadna liczba w `strengths` nie jest mniejsza od 0, a siły stworzenia są `null` w każdej
  z trzech chwil albo w żadnej;
- strona pokonana nie robi już nic: tury stworzenia (`creatureAction`) brakuje tylko
  w ostatniej rundzie, a powód zgadza się z wynikiem walki.

Runda może nieść `creatureEffects`, czyli to, co w niej zrobiło podpalenie. Klucz jest
nieobecny, gdy stworzenie nie płonęło, a gdy jest, ma dokładnie klucz `burn`. Działanie
postaci w walce może nieść `power` (D-791): klucz nieobecny albo jedna z mocy `flame`,
`ember`, `frost`, i tylko przy ciosie (`strike`) albo rzucie (`throwWeapon`), który
trafił i zostawił stworzenie przy zdrowiu.

Czynności i warunki programu obozowego `checkStoredProgram` porównuje z listami
obozu z `src/browser/sim/data/camp-programs.ts` i odmawia programu, który trzyma
coś spoza nich, choć dane gry to znają (D-992). Zdjęcie czegoś z tych list każe
więc odrzucić zapisy, które to trzymają, a czytnik kończy wtedy przebieg mapy,
podróż i pętle (D-546).

W podróży wczytanie porównuje brakujące sztuki kafelka z rzeczami, które kładzie na nim
ziarno według `src/browser/sim/data/lands.ts` (D-213, D-1168). Zmiana, po której ziarno
kładzie na kafelkach co innego, podnosi więc wersję zapisu.

Niczego innego z danymi gry nie porównuje (D-213); warunek programu czyta
`checkStoredProgram` po rodzaju, typie liczby i identyfikatorze miejsca, tym
samym odczytem, którym edytor czyta warunek, którego edycja nie ruszyła (D-376,
D-459). Stan ponad limitem z danych znaczy
pełne albo wyczerpane, a limitu pilnuje symulacja w chwili ruchu (D-386).
Zmiana balansu i innych danych nie podnosi więc wersji sama (poza dodaniem albo
usunięciem zwykłej czynności, poza zmianą tego, co ziarno kładzie na kafelkach
podróży, i poza zmianą, po której stary dokument opisuje
grę, jakiej reguły już nie robią; te ją podnoszą) i nie każe odrzucić dokumentu
bieżącej wersji, chyba że zmienia to, co według akapitów wyżej wczytanie czyta
z danych: dokument bieżącej wersji, który po takiej zmianie przestaje się z tym
zgadzać — na przykład nazywa identyfikator, jakiego dane już nie mają — dostaje
odmowę z powodem `shape` i trafia do czytnika z D-206, który przenosi z niego to,
co rozumie, a resztę wymienia graczowi (zdanie „Zapis był uszkodzony. Gra wczytała
z niego to, co się dało.”). Identyfikator, który dane zastąpiły albo usunęły,
czyta czytnik przez wpis w `src/browser/sim/data/former-names.ts` (D-549), więc
taki dokument nie jest odrzucany jako inna wersja ani jako uszkodzony.

## Examples

### Ścisłe wczytanie

`src/browser/sim/saved-game.ts` czyta dokument przez małe funkcje, które
każdą wartość sprawdzają i zwracają nową: `fields` wymaga dokładnie podanych
własnych kluczy, `list` listy bez luk, `oneOf` klucza listy zamkniętej danych,
a `finite`, `integer` i `count` liczby o swoim zakresie. Program czyta sprawdzenie programów
z `program-check.ts` przez `checkStoredProgram`: jak edytor, lecz liczbę i miejsce
warunku tylko po typie i identyfikatorze; jego odmowę, `ProgramCheckError`, `admitted` zamienia na odmowę
tego pliku, a komunikat tej odmowy nie zamienia obiektu na tekst, bo obiekt
z dokumentu może tego odmówić. Każda odmowa przerywa czytanie wyjątkiem
`Refused`, własnym tego pliku, który łapie jedna funkcja eksportowana,
`loadSavedGame`, i zamienia na
`{ ok: false, reason }`. Dokument z serwera ma obok `version` i `game` klucz
`revision`, którego stan gry nie zawiera; dokument zachowany w pamięci strony
go nie ma, a wczytanie przyjmuje oba.

### Plan wyprawy i skrzynia

Plan wyprawy programu (`tripPlan`, listy `take` i `bring`) czyta sprawdzenie
programów z `program-check.ts`, to samo, przez które gra przyjmuje plan od gracza:
każda liczność jest bezpieczną liczbą całkowitą od 1 (D-181), więc gra nie
trzyma liczności, której wczytanie by odmówiło. Zamrożony plan wynoszenia
przebiegu (`bringPlan`) i to, co ukończenie włożyło do skrzyni (`deposited`),
czyta `tripList`: przedmiot z danych, każdy najwyżej raz na liście, liczność
bezpieczna od 1. `deposited` jest `null` dokładnie wtedy, gdy przebieg nie ma
ukończenia, a przy ukończeniu jego pozycje idą w kolejności `bringPlan`, każda
najwyżej w zaplanowanej liczności (D-179, D-189). Skrzynię czyta `chest`: sztuki według
przedmiotu, klucz z liczbą 0 dozwolony, w dowolnej liczbie.

### Funkcje i numery ich reguł

Funkcje gracza (D-1140) stoją w grze jako lista `functions` obok licznika
`nextFunctionId`: oba klucze są albo obu nie ma, a lista bywa pusta, gdy zniknęła
ostatnia funkcja. Kopia przebiegu mapy ma tak samo parę `functions` i
`baseFunctions`, bo wersja funkcji w przejściu może się różnić od tej z listy
(D-164); wszystkie są rodzaju „na mapę”, a gra z taką kopią ma też `functions`.
Każdą listę czyta `functionList`: numery od 1, każdy raz i poniżej `nextFunctionId`,
nazwa jak nazwa programu, rodzaj `map` albo `camp`, a reguły przez
`checkStoredFunctionContent` z `program-check.ts`, czyli tak jak reguły programu tego
rodzaju, bez użycia innej funkcji i z numerem reguły mniejszym od
`COMPOSED_NUMBER_BOUND` z `src/browser/sim/program-functions.ts`. Nazwy są różne,
bez względu na wielkość liter, tylko na liście gracza: w kopii dwie funkcje mogą
nosić tę samą, gdy gracz nadał ją na liście innej funkcji. Użycie funkcji
(`{ use }`) stoi w regule tylko wtedy, gdy funkcja o tym numerze i rodzaju programu
jest na liście, z której ten program bierze: programy gracza z listy gry, kopia
i jej baza ze swoich.

Funkcja przechowuje swoje zmienne (D-1200): `variables` obok licznika `nextVariableId`,
oba klucze albo żaden, a lista bywa pusta, gdy zniknęła ostatnia zmienna. Użycie
przechowuje wartości: `values` z jedną wartością na każdą zmienną swojej funkcji, pod
numerem zmiennej; w użyciu funkcji, która nigdy nie miała zmiennej, klucza nie ma,
a użycie funkcji, której zniknęła ostatnia zmienna, wczytuje się i z `values: {}`,
i bez `values`.
Zmienne, znaki zmiennych w regułach funkcji i wartości czyta sprawdzenie programów
przez `src/browser/sim/variable-check.ts`; `saved-game.ts` przekazuje mu te klucze.
Lista gracza i kopia mogą trzymać inne zmienne tej samej funkcji, więc wartości programu
sprawdza się wobec funkcji z listy, a kopii i jej bazy wobec własnych. Rzecz, której gra
nie ma, stoi jako wartość albo wartość początkowa jak inne pominięte elementy (D-547).
Program pętli zarobkowej ma reguły już wypełnione wartościami, bez reguł z rzeczą, która
tam nie pasuje.

Reguła funkcji ma w każdym użyciu własny numer, ujemny, złożony przez `innerRuleId`
z numeru reguły, która używa funkcji, i numeru reguły w funkcji. `ruleNumber` i
`ruleKey` przyjmują numer zwykły albo złożony z dwóch numerów od 1 i mniejszych od
`COMPOSED_NUMBER_BOUND`. W licznikach reguł stoją dokładnie numery z
`expandedProgram`, więc złożony tylko tam, gdzie program ma to użycie, a funkcja tę
regułę, a znak przy regule tylko przy regule z licznikiem. Czynność w toku, tura walki
i starty reguł w walce numeru z kopią nie porównują, tak samo jak zwykłego: gracz może
usunąć regułę w trakcie czynności, która trwa dalej, a gra taki stan zapisuje (D-386).
Złożony numer jest tam obcy tylko w pętli zarobkowej, której program ma reguły funkcji
wpisane zwykłymi numerami, i w grze bez `functions`. Program pętli czyta
`checkStoredLoopProgram`: warunek połączony z warunkiem użycia (D-1143) może w nim stać o jedno
zagnieżdżenie głębiej niż w programie gracza.

### Umiejętności postaci i wprawa

Umiejętności postaci drużyny i postaci przebiegu czyta `characterSkills`:
umiejętności z danych, każda z wprawą od 0 i rangami gałęzi własnego drzewa,
ranga od 1, kupiona tylko w drzewie, które zawiera Zrozumienie (D-191, D-200). Drzewa Zrozumienia i odkrycia (`trees`) są listą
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
z zakończonym przebiegiem pętli to `shape` (D-241). Pętla, która czeka na
komplet, ma `run` równe `null` i `waiting`, i wraca czekająca od tej samej
chwili; dokument z `run` równym `null` bez `waiting` albo z oboma to `shape`.
Wczytanie niczego nie posuwa
naprzód: chwilę zapisu bierze z dokumentu, a minuty nieobecności dolicza osobny
krok po wczytaniu (D-247).

### Podróż po wczytaniu

Podróż stoi w nieobowiązkowym kluczu gry `journey`; gra bez podróży tego klucza nie ma.
Jej część wspólną z przebiegiem mapy czyta `runBody`, a pola przebiegu
ręcznego `managedRun`, więc nowe pole wspólne dopisz tam, raz dla obu. Podróż, która
trwała, wraca zatrzymana, a zakończona zakończona (D-212). Jej postać nie stoi naraz
w przebiegu mapy, w pętli ani w zatrzymanej pętli, także gdy podróż już się skończyła.

Podróż wiąże na starcie dwie liczby, których potem nie zmienia: `practiceFrom`,
czyli „Najdalej z powrotem” postaci, próg wprawy, i `farthestBefore`, czyli jej
„Najdalej”. Wczytanie nie porównuje `practiceFrom` z obecnym „Najdalej
z powrotem” postaci, bo śmierć może je wyzerować, ani wprawy podróży
z odległością.

Walka podróży — `activeCombat` i `lastCombat` — ma ponad walkę na mapie `tilesToCamp`,
odległość od obozu pola, na którym się zaczęła, z której biorą się liczby przeciwnika
(D-1162); walka na mapie tego klucza nie ma i wczytanie mu go odmawia.

Świat podróży w zapisie ma inną postać niż w stanie gry (D-1168): `saveJourneyWorld`
zapisuje każdy odkryty kafelek jako krok od poprzedniego, a z kafelka, z którego coś
zniknęło, liczbę brakujących sztuk każdej rzeczy, w kolejności, w jakiej kładzie je
ziarno. Dokument nie jest więc stanem gry: stan bierz z wczytania, nie z dokumentu.
Wczytanie odmawia, gdy kafelek stoi dwa razy, gdy obóz nie jest odkryty i gdy sztuk
brakuje na nieodkrytym kafelku albo liczb nie jest tyle, ile rzeczy kładzie tam ziarno.
Postać na nieodkrytym kafelku i więcej brakujących sztuk, niż kafelek miał, wczytują się.
Przy regule znak podróży ma tylko dwa powody, `contradictory` i `covered` (D-1475), a jego
`outing` jest zawsze `null`, bo podróż nie ma mapy; wczytanie odmawia innego powodu i
każdego innego `outing`.
Zmiana tego, co ziarno kładzie na kafelkach, podnosi więc wersję zapisu.

Czytnik świata nie przenosi: podróż, która trwała, kończy się jak bezpieczny powrót
(D-546, D-1010).

## Where in code

- `src/browser/sim/`
- `src/browser/sim/saved-game.ts`
- `tests/sim/saved-game.test.mjs`
