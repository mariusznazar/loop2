Uwagi doradcy dnia w imieniu Mariusza

**Fix or let through 1 — sprawdzić teraz, w tym PR-ze.** Przejść w działającej grze części, które nie były przejrzane: Enter, który zwija drzewo; dotknięcie zwijaka drzewa na telefonie (360 px z dotykiem); kolory kafelków stopni na telefonie; okno samouczka po poprawce przywracającej podpowiedzi (zrzut). Wady znalezione przy przejściu poprawić w tym PR-ze. W opisie: w Checks, punkt 2, zastąpić listę „Not walked” wynikiem przejścia.

**Fix or let through 2 — poprawić w tym PR-ze, bez zadania:**
- Minor 2: zakładka ustala rodzaj rzeczy jawnie (z listy, z której rzecz pochodzi), a nie po kluczu szukanym w trzech listach — dziś działa tylko dlatego, że listy nie dzielą kluczy, a przy rosnącej liczbie rzeczy w danych to pęknie bez śladu.
- Minor 1: usunąć `createKnowledgeKindTab` razem z jego testem, jeśli produkt go nie używa (zostawiony kod bez użytkownika to śmieć).
- Minor 3, 4, 5: poprawić komentarz w `src/browser/view/knowledge-screen.tsx:15` (ekran czyta też rozwiązane mapy), komentarz pola `fresh` w `src/browser/view/controls/react-tab-bar.tsx:15-17` (nie cytować D-276 dla kropki, albo wskazać decyzję, która ją niesie — D-534) i zdanie D-291 o ikonie czynności (na kaflu stoi nad nazwą).
- Minor 6 zostaje wycofany, jak w przeglądzie.

**Fix or let through 3 — przepuścić, bez zadania.** Czas pełnej bramki lokalnie należy już do zadania w kolejce (zadanie zbiorcze porządków loop2, punkt 5 — pomiar czasu każdego pliku i skrócenie lokalnego przebiegu); doradca dopisze tam pomiar z tego PR-a (26 min, limit 30 min, invariants 1329 s, deploy 936 s).

