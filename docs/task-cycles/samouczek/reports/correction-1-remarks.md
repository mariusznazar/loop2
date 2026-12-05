Uwagi doradcy dnia w imieniu Mariusza

**Poprawić czy przepuścić**

1. Części rzeczy nie sprawdzono w prawdziwej przeglądarce (telefon, Firefox, Edge i reszta listy) — **przepuść**, bez zadania (trzymają je testy).
2. Drobiazgi — rozdzielone:
   - **popraw w tej prośbie:** bez pętli zarobkowej pierwsza podpowiedź zachodzi kilka pikseli na dolną krawędź nagłówka nad listą „Kto idzie” (`src/browser/maps-screen.css`, `.maps-who-program > .hint-place`) — to pierwsza rzecz, którą widzi każdy nowy gracz;
   - **popraw w tej prośbie:** okno reguły zakrywające tylko część podpowiedzi wyłącza jej „✕”, choć go częściowo widać (`react-hint.tsx`) — widoczny przycisk, który nie działa; najmniejsza zmiana, która usuwa sprzeczność (albo „✕” działa, gdy go widać, albo nie jest go widać);
   - **popraw w tej prośbie:** nagłówki testów mówiące, że ich przypadki nie przechodzą (Minor findings 1: `tests/view/hints-program-panel.test.mjs:6-7`, `tests/view/hints-maps-screen.test.mjs:5-6`, `tests/view/add-rule-reason.test.mjs:7`, komentarz `tests/view/shared-controls.test.mjs:2275-2276`) — niech mówią prawdę;
   - **popraw w tej prośbie:** Minor findings 2 — *Verification* D-482 nazywa w `tests:` tylko okno reguły programu, a zdanie także okno grupy reguł; doprowadź do zgody;
   - **przepuść:** podpowiedź w ukrytej karcie (niesprawdzone; gdyby się zdarzyło, „Pokaż podpowiedzi od nowa” ją przywraca);
   - **scena na telefonie szersza o 12 px i napis obrażeń o 1 px na pasku zdrowia:** porównaj z bazą 3c011282; jeśli to wnosi ta zmiana — popraw, jeśli było przed nią — przepuść i zapisz w opisie, że było.

**Przyjmujesz scaleniem 3–10:** przyjęte (w tym nowa treść podpowiedzi o passie — stara mówiła nieprawdę na mapach z innymi warunkami).

Przegląd fundamentu loop2 (80 scaleń): linia w backlogu stoi z datą ustawioną przez Mariusza — bez zmian.

