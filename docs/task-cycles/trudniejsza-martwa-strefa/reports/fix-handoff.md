# Handoff: poprawka usterek Minor z przeglądu całej zmiany

Twój wariant pod `make-change`: "the fix of a review's findings". Metoda: `.the-way/task-cycle/change/SKILL.md`.

- Findings: `.runs/task-cycles/trudniejsza-martwa-strefa/reports/review-whole-findings.md`. Zakres poprawki od przejrzanego head `b0966fa4`. Trzy osobne uwagi, popraw wszystkie (albo odpowiedz dowodem na którą uważasz za błędną).
- Uwaga 1 dotyka stylów nagłówka wyprawy (część `browser-view`): przed zmianą przeczytaj w całości `guidelines/styleguide-browser-view.md` i `guidelines/coding-browser-module.md`, a w `foundations/decisions.md` wpisy D-311 i D-456. Poprawka ma dotyczyć nagłówka na wszystkich mapach i nie zmieniać jego układu na telefonie. Jeśli wymaga wyboru projektowego, którego zadanie, decyzje i styleguide nie rozstrzygają, wróć z `returned` bez kodu, z możliwymi drogami.
- Po poprawce uwagi 1 sprawdź w przeglądarce (1280 x 720, pauza; telefon 360 x 740), zrób nowe zrzuty w miejsce nieaktualnych i podaj adresy. Sonda recenzenta: `.runs/task-cycles/trudniejsza-martwa-strefa/reports/review-whole-2-header-probe.mjs`.
- Uruchom testy dotknięte poprawką, prettier/eslint; dla stylów także testy widoku i niezmienników designu, które obejmują zmieniany plik.
- Katalog na kopie robocze: `.runs/author/`. Raport: `.runs/task-cycles/trudniejsza-martwa-strefa/reports/fix-report.md` (jest wejściem skryptów cyklu, więc zapisz jako plik).
- Te same zasady zasobów komputera i commitów co w `reports/author-handoff.md` (nie pushuj, nie uruchamiaj pełnej bramki).
