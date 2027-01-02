# Raport kroku powrotu

## Status

`done`. Krok niczego w repozytorium nie zmienił, więc nowego commita nie ma. Głowa to nadal `50e557e2b`. Numery D-1670 do D-1674 są wolne.

## Porównanie z fundamentem

Zakres: `0b3b7d76a..50e557e2b`. Zadanie nie niosło ustaleń do zapisania.

| Wpis | Wynik |
|---|---|
| D-77, D-405, D-406, D-950, D-951, `gate-parts` | zgodne: cztery części, ta sama kolejność etapów, nowy plik testu nadal sam wchodzi do części |
| D-413 | zgodne: plik CI się nie zmienił |
| D-206, `saved-game-reader` | zgodne: w `src/` nic się nie zmieniło |
| D-255, D-256, D-258, D-110, `local-start-access` | zgodne: adresy, nagłówki, baza i certyfikat lokalnego startu bez zmian |
| D-431 | wiążące zdania zgodne; uzasadnienie opisane niżej |
| D-432 | zgodne: przyczyny obu losowych porażek są znane, więc wpisów w rejestrze nie ma |
| D-266, D-273, D-600, `application-build-drawings` | zgodne: budowa usuwa te same katalogi i odmawia tych samych plików, zmienił się tylko sposób kończenia procesu |
| D-268 | zgodne: limit pamięci działa na proces, a nie na liczbę plików naraz |
| D-537, `node-script-rules` | zgodne: odmowa nieznanego argumentu nadal kończy się kodem 2 |
| mapa części, `build-tools` i `test-helpers` | zgodna: żaden plik nie doszedł ani nie zmienił miejsca |

**D-431.** Uzasadnienie mówi, że start uznaje serwer za gotowy, gdy połączenie przyjmie serwer jego własnego procesu. Od tej zmiany połączenie przyjęte przez proxy się nie liczy. Zostawiłem ten tekst: metoda każe nie ruszać *Rationale*, a zadanie każe nie zmieniać D-431. Opis testów w *Verification* też zostaje, bo zmiana tylko przeniosła asercje testu do wspólnej funkcji, a test sprawdza to samo.

## Wybory i ich miejsce

| Wybór | Gdzie stoi |
|---|---|
| start trzyma port serwera i pomija połączenia proxy | kod z komentarzem, dwa testy i wiersz `scripts/local-start.mjs` w `guidelines/testing.md`; bez wpisu, bo zadanie każe zostawić D-431 |
| testy Node w części na wszystkich procesorach | wartość w kodzie, z komentarzem i testem |
| udziały liczone z najwolniejszych przebiegów | `guidelines/testing.md` i komentarz przy `PARTS` |
| jak test podróży wyjmuje miejsca | `guidelines/testing.md` i komentarz przy funkcji |
| budowa gry i strony rysunków kończy się bez `process.exit` | kod z komentarzem i testy |

**Ogólnej reguły o `process.exit` nie napisałem.** Jej miejscem byłyby wytyczne skryptów Node (`guidelines/coding-node-script.md`), ale wzorzec tego rodzaju, `scripts/measure-passwords.mjs`, sam tak kończy pracę. Reguła od razu przeczyłaby wzorcowi, a zmiana wzorca wychodzi poza zadanie.

- **Bez reguły:** dwie budowy są chronione testami, ale nowy skrypt może powtórzyć błąd i czasem zawisnąć.
- **Z regułą:** trzeba poprawić wzorzec i kilka innych skryptów w osobnym zadaniu. Potem reguła obowiązuje do czasu, gdy używany Node.js dostanie poprawkę.
- **Propozycja do opisu prośby:** osobne małe zadanie.

**Fakty o środowisku: żaden.** Zmiana opiera się na błędzie Node.js (nodejs/node#64274) i na tym, że Node zostawia jeden procesor wolny. Fakt może stać w pliku tylko wtedy, gdy powołuje się na niego decyzja albo niezmiennik, a żaden się nie powołuje. Oba źródła są opisane w komentarzach kodu.

**Słownik:** żadnego nowego słowa w osobnym znaczeniu.

## Parts and their checks

`none`. Zmiana nie pisze ani nie zmienia żadnego wiążącego zdania decyzji i nie usuwa żadnego niezmiennika.

## Sprawdzenia

| Polecenie | Wynik |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0, bez błędów |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, bez błędów i ostrzeżeń |

Testów nie puszczałem, bo żaden plik się nie zmienił. Pełny przebieg na tej głowie zamawia orkiestrator.

**Próba własnej pracy:** najbardziej zagrożone było „żadne inne miejsce nie mówi po staremu”. Wyszukiwania niżej nie znalazły takiego miejsca poza uzasadnieniem D-431.

**Przejście po produkcie:** nie dotyczy, krok niczego nie zmienił.

**Other places that state what changed:** szukałem w plikach gita bez `.the-way`: `process.exit` przy słowach o zawieszeniu, wolnego portu i jego zwalniania, „every place of the journey/document”, `node_shares` i udziałów plików Node, „one/every processor” i „jeden procesor”, wyniku `npm run build`, serwera własnego procesu. Przeczytałem też opis testów i lokalnego startu w `README.md`. Nieaktualne jest tylko uzasadnienie D-431, które zostaje.

## Poza przydziałem

D-49, D-256, D-258, D-268, D-273 i D-537, bo dotyczą plików, które zmiana rusza. `README.md` i `guidelines/coding-node-script.md`, do szukania miejsc i do wyboru o `process.exit`.

## Kopie robocze

`.runs/author/` z jednym spisem decyzji: usunięty.

**Unread material:** none

**Searches not found or unclear:** none
