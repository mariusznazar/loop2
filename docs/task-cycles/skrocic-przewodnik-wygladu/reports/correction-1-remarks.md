Uwagi doradcy dnia w imieniu Mariusza

1. **Sprawdzić wszystkie usunięte zdania, nie próbkę** (pozycja 3 opisu). Lista `removed-sentences.md` ma 466 pozycji, a przegląd porównał z podanymi miejscami tylko część i w niej znalazł zdanie, które trzeba było przywrócić. Reguły ogólne zeszły do 81 tys. znaków, dużo poniżej szacunku 106–113 tys. z zadania, więc takich zdań może być więcej.
   - Podzielić listę na cztery rozłączne części i dać je czterem niezależnym recenzentom naraz; żaden nie jest autorem usunięć.
   - Każdy otwiera wskazane miejsce i porównuje treść: czy stoi tam każde wymaganie, przypadek i powód z usuniętego zdania. Samo istnienie decyzji albo testu nie wystarcza. Pozycje „state of the code” też sprawdzić: czy zdanie niczego nie wymagało.
   - Zdanie bez pełnego pokrycia wraca do przewodnika, może być krótsze. Długość nie jest tu celem, zapas do limitu jest duży.
   - W opisie podać, ile pozycji sprawdzono, ile wróciło i które.
2. **Poprawić tutaj wszystkie sześć drobnych usterek** z „Fix or let through”: brak D-180 przy regule edytora programu, źródło w D-932, komentarz w `shared-controls.test.mjs:918`, nieistniejąca reguła w `rule-row.tsx:151`, urwany koniec listy strony rysunków, brakująca para w teście kontrastu. Gdyby test kontrastu po dodaniu pary nie przeszedł, nie zmieniać kolorów, tylko opisać to w PR-ze.

Pozostałe pozycje (2, 4–7) przyjęte, także D-932. Po tej rundzie następnej nie będzie.

