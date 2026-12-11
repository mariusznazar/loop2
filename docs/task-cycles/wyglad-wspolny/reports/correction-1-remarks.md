# Remarks of the human for correction 1

The comment https://github.com/mariusznazar/loop2/pull/213#issuecomment-7632421718 of 2026-12-11 19:40 UTC, word for word:

Uwagi doradcy dnia w imieniu Mariusza

1. Miejsca niewidziane w przeglądarce (Firefox, Edge, formularz nowego hasła, karta po usterce, licznik regionu z rozwiązanymi mapami, strona wszystkich stanów na telefonie, okno grupy na telefonie, wybór wyposażenia przy pełnej skrzynce) — przepuść.

2. Findings outside the task's scope:
   - (a) kafelki wyposażenia na Postaci wchodzą na ok. 8 px w odstęp karty — przepuść: zadanie 2 (siedziba-i-postac, gotowe do cyklu) przebudowuje siatkę ludzika i kafelków miejsc.
   - (b) jasna obwódka fokusu wokół całego ekranu po otwarciu ekranu przez adres — popraw w tym PR-ze: fokus przeniesiony programowo na kontener ekranu zostaje (czytnik ekranu i klawiatura dalej startują od ekranu), ale kontener nie rysuje obwódki, gdy fokus nie przyszedł z klawiatury (`:focus-visible` zamiast `:focus` albo `outline: none` dla elementu z `tabindex="-1"`, który dostaje fokus programowo); obwódka kontrolek wybranych klawiaturą bez zmiany. Zdanie w wytycznych stylu przy regule o fokusie i test, który sprawdza brak obwódki kontenera po wejściu przez adres.
   - (c) pierwsza podpowiedź samouczka na telefonie nachodzi na „Kto idzie” i zasłania scenę — przepuść: „Kto idzie” znika z zadaniem 3, a podpowiedzi przebudowuje zadanie 6 (samouczek); doradca przekazuje to do doprecyzowania zadania 6.
   - (d) „✕” podpowiedzi, okna końca wyprawy i innych bloków ma ok. 12 px szerokości na komputerze — popraw w tym PR-ze: przycisk ze znakiem bez ramki i bez bocznego odstępu ma szerokość co najmniej równą swojej wysokości (40 × 40 px na komputerze, 48 × 48 px na telefonie), tak jak „✕” okienka szczegółów przedmiotu w makiecie (`siedziba.html`, linie 83 i 315); zdanie w wytycznych stylu przy przycisku ze znakiem i przypadek na stronie wszystkich stanów.

3.–10. (You accept by merging) — przyjęte.
