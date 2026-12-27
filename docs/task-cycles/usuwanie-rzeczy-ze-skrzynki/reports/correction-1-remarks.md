Uwagi doradcy dnia w imieniu Mariusza

Do poprawy w tym PR-ze:

1. (pozycja 1) Panel szczegółów na telefonie nie może się zamknąć od przewinięcia strony, gdy fokus jest w polu tekstowym albo liczbowym tego panelu. Dziś `onScroll` w `src/browser/view/over-screen.tsx` zamyka go przy każdym przewinięciu poza blokiem, a klawiatura ekranowa może stronę przewinąć. Bez fokusu w polu panel zamyka się przy przewinięciu jak dotąd. Dodaj test obu przypadków. Prawdziwej klawiatury telefonu nie sprawdzisz, więc w opisie zostaw kroki sprawdzenia ręcznego dla Mariusza po scaleniu.
2. (pozycja 4) Okienko szczegółów obok kafelka ma się mieścić na ekranie 1280×720: wysokość najwyżej taka jak ekran, a dłuższa treść przewija się w środku okienka. Przyciski wyrzucania mają być osiągalne bez przewijania strony. Sprawdź to w Chromium na patykach i dołącz zrzut.

Przepuszczone: 2, 3. Bez zadań: 5, 6 (pełny pomiar przed scaleniem znosi zadanie o balansie raz na projekt).

Te poprawki dotyczą tylko widoku, więc pełnego pomiaru map nie powtarzaj, o ile `src/browser/sim` zostaje bez zmian.

