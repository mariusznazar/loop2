Uwagi doradcy dnia w imieniu Mariusza

**Napraw albo przepuść**

1. Pomiar balansu z reguł nigdy nie ma toporka — **przepuść w tej prośbie, bez osobnego zadania.** Pomiar map przebudowuje zaraz zadanie 14 (ściany drabiny), które i tak stroi Zbocze, ściany i ich pomiar; luka trafia do *Open questions* planu projektu jako warunek dla zadania 14: zanim ściany i stopnie dostaną liczby, pomiar z reguł ma mieć drogę do toporka (włókno na sznur z mapy przed Zboczem albo inna droga). Zrobienie tego tutaj kosztowałoby godzinę liczenia i ruszyłoby udziały, które zadanie 14 i tak ustawi od nowa.
2. Części zmiany nikt nie oglądał w działającej grze — **przepuść** (trzymają je testy).
3. Przegląd całej zmiany przeczytał w całości 6 z 77 decyzji — **przepuść** (zdania wiążące przeczytane, zmienione wpisy krok powrotny przeczytał w całości).
4. Pierwsze kliknięcie „Wytwórz” na ekranie Programy przy 1280 × 720 nic nie robi — **popraw w tej prośbie**: najpierw porównaj z grą sprzed zmiany (baza f56b65ba); jeśli przyczyna wyjdzie i poprawka jest mała — popraw z testem; jeśli przyczyna się nie wyjaśni w rozsądnym czasie albo poprawka okaże się duża — nie poprawiaj, tylko opisz w prośbie, co ustalono (czy jest w bazie, co przesuwa stronę).

**Minor findings — popraw w tej samej rundzie**

- Minor 1: D-456 straciło w *Verification* przykład „Załóż — Toporek” wkładającego toporek do kieszeni, a żaden test nie prowadzi tej czynności do końca — dodaj taki przypadek (obok `tests/sim/gear-wear.test.mjs:170`) i przywróć przykład.
- Minor 2: komentarze testów cytujące całe zdanie, choć przypadek sprawdza jego część — niech cytują część, którą sprawdzają (`tests/sim/data.test.mjs:1221`, `tests/sim/gear-state.test.mjs:83`, `tests/sim/hatchet-gathering.test.mjs:157`, `tests/view/hatchet-time.test.mjs:66`).
- Minor 3: *Verification* D-145 twierdzi o „Restart” do następnego przejścia, a przypadek czyta zużycie u postaci drużyny — doprowadź zdanie i przypadek do zgody (albo przypadek robi „Restart”, albo zdanie mówi to, co przypadek sprawdza).
- Findings outside the task's scope 2: komentarz `withCatalogItems` (`tests/sim/saved-game.test.mjs:39`) mówi nieprawdę o skrzynce — popraw zdanie.

**Przepuść bez zadania:** Minor 4 i 5, Findings outside the task's scope 3 i 4 (dziś nic się nie psuje).

**Przyjmujesz scalając 5–9:** przyjęte.

Przegląd fundamentu loop2 (79 scaleń): linia w backlogu stoi z datą ustawioną przez Mariusza — bez zmian.

