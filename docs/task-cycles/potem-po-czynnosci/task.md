---
title: "loop2: wiersz „Potem” na ekranie przejścia pokazuje regułę, którą program wybierze po skończeniu bieżącej czynności"
status: draft
created: 2026-12-08T21:19
updated: 2026-12-08
tags: [zadanie]
related: "the project note in the author's backlog"
---

# loop2: wiersz „Potem” na ekranie przejścia pokazuje regułę, którą program wybierze po skończeniu bieżącej czynności

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Pod sceną ekranu przejścia wiersz „Potem” ma mówić graczowi, co postać zrobi po skończeniu czynności, którą właśnie wykonuje.
- Dziś wiersz pokazuje regułę, która wygrywa w bieżącej minucie gry, więc gdy czynność zmienia stan (np. zbieranie zapełnia plecak), program po jej końcu wybiera co innego, niż zapowiadał wiersz.
- Gracz, który z ekranu przejścia próbuje zrozumieć swój program, uczy się wtedy zapowiedzi nie ufać albo szuka w programie błędu, którego tam nie ma.

### To do

1. Wiersz „Potem” pokazuje regułę, którą program wybierze w minucie końca bieżącej czynności, policzoną na przewiniętej do tej minuty kopii stanu przejścia, z tymi samymi generatorami losowania, które przejście ma w swoim stanie; stan gry się przy tym nie zmienia.
2. Gdy między bieżącą minutą a końcem czynności, minutę końca włącznie, wypada napad, odkrycie, śmierć postaci albo ukończenie mapy, wiersz „Potem” pokazuje regułę, która wygrywa w bieżącej minucie, tak jak dziś.
3. W minucie rozstrzygnięcia walki, gdy „Teraz” jeszcze czyta „Walczy z …”, a symulacja zaczęła już czynność po walce, wiersz „Potem” pokazuje regułę tej czynności — to, co nastąpi po tym, co stoi w „Teraz”.
4. W pozostałych minutach napadu i na ekranie po końcu przejścia wiersz „Potem” pokazuje to co dziś: regułę walki, którą wybierze pierwsza tura, i regułę wygrywającą w zatrzymanej minucie.
5. Decyzja D-335 w `foundations/decisions.md` (nagłówek „What does „Potem” say on the screen of a map run?”) mówi to, co punkty 1–4, razem z tym, co przyjmuje się wraz ze zmianą (patrz *Decisions in play*).

### Acceptance criteria

- Zmiana programu kopii w trakcie czynności zmienia „Potem” od razu, tak jak dziś zmienia podświetlenie reguły wygrywającej w panelu programu.

### Questions to settle

- Którą drogą idzie zadanie: dokładna zapowiedź z przewiniętej kopii stanu, zapowiedź z przewidywanego wyniku, napis, który nie obiecuje przyszłości, czy porzucenie zadania?
  - Answer: dokładna zapowiedź z przewiniętej kopii stanu. „Potem” pokazuje regułę, którą program faktycznie wybierze po końcu bieżącej czynności; D-335 do przepisania — panel programu mówi „teraz”, „Potem” mówi „po tej czynności”.
  - Not chosen:
    - zapowiedź liczona z przewidywanego wyniku (średniego albo najgorszego) — wymaga tego samego przewijania stanu, a i tak czasem się myli, bo wynik jest znany dokładnie
    - napis, który nie obiecuje przyszłości, np. „Gdyby wybierał teraz: …” — jedna zmiana tekstu i brak rozjazdu z panelem, ale gracz dalej nie wie, co postać zrobi po bieżącej czynności, czyli nie dostaje tego, o co pytała uwaga 5 z 6.12.2026
    - porzucenie zadania — zapowiedź dalej zmienia się w chwili końca czynności i gracz uczy się jej nie ufać
  - Source: Mariusz, 2026-12-08, przekazane przez sesję doradcy dnia: „1 a” — „„Potem” pokazuje regułę, którą program faktycznie wybierze po końcu bieżącej czynności (przewinięta kopia stanu); D-335 przepisać — panel mówi „teraz”, „Potem” mówi „po tej czynności”.”
- Co pokazuje „Potem”, gdy przed końcem czynności wypada napad albo odkrycie?
  - Answer: to co dziś — regułę wygrywającą teraz; wiersz nic nie zdradza.
  - Not chosen:
    - też dokładnie — wiersz zdradza napad kilka minut wcześniej, więc gracz zdąży dopisać regułę walki, i może nazwać regułę jeszcze nieodkrytą: realna przewaga i zepsuta niespodzianka
    - napis „nie wiadomo” — sam zdradza, że coś się zbliża
  - Source: Mariusz, 2026-12-08, przekazane przez sesję doradcy dnia: „2 b” — „Gdy przed końcem czynności wypadnie napad albo odkrycie, wiersz pokazuje to co dziś (regułę wygrywającą teraz), nic nie zdradza.”
- Co pokazuje „Potem”, gdy przejście kończy się śmiercią postaci albo ukończeniem mapy przed końcem czynności albo w minucie jej końca?
  - Answer: to samo co przy napadzie i odkryciu — regułę wygrywającą teraz; wiersz nic nie zdradza.
  - Not chosen:
    - dokładnie: reguła wygrywająca w zatrzymanej minucie po śmierci albo ukończeniu — z wiersza uważny gracz odczyta, że koniec nadchodzi, czyli wiersz zdradza wynik przed czasem
    - osobny napis, np. „przejście się skończy” — zdradza koniec wprost
  - Source: doradca dnia w imieniu Mariusza (tryb samodzielny), 2026-12-08: „3 a” — „Pytanie 3 wynika z zasady, którą Mariusz już przyjął w 2 b („nic nie zdradza”).”
- Co pokazuje „Potem” w minucie rozstrzygnięcia walki, gdy „Teraz” jeszcze czyta „Walczy z …”, a symulacja już zaczęła następną czynność?
  - Answer: regułę czynności, która właśnie ruszyła po walce, tak jak dziś — „Potem” mówi, co nastąpi po tym, co stoi w „Teraz”.
  - Not chosen:
    - zapowiedź za tą nową czynnością — czynność zaczęta po walce przez minutę nie stoi w żadnym wierszu, „Potem” przeskakuje krok
  - Source: doradca dnia w imieniu Mariusza (tryb samodzielny), 2026-12-08: „4 a” — „Pytanie 4 to szczegół w ustalonym kierunku: „Potem” mówi, co nastąpi po tym, co stoi w „Teraz”.”; stan kodu: `src/browser/sim/game.ts:313-317` na `f38cb91e` — `nowLine` zwraca walkę, gdy `run.lastCombat.resolveMinute === run.minute`, choć `run.activeCombat` jest już puste, a w `run.current` stoi nowa czynność.

## Context

- Źródło zadania: uwaga 5 Mariusza z przejścia gry 6.12.2026: „Zastanawiam się czy informacja o tym co się wydarzy potem nie mogłaby brać pod uwagę co się zmieni w "stanie" po wykonywanej obecnie akcji, ale nie jestem pewny jak to dobrze zrealizować.”
- Wynik czynności jest dokładnie wyliczalny w chwili jej trwania: każde losowanie przejścia bierze liczbę z generatora, którego stan stoi w stanie przejścia (D-22; pola `gatherRandom`, `wanderRandom`, `attackRandom`, `pieceRandom` w `src/browser/sim/run.ts`).
- Dziś „Potem” liczy funkcja `nowAndNext` w `src/browser/sim/game.ts` (komentarz nad nią zaczyna się od „What the rows „Teraz” and „Potem” of the screen of a map run name”, około linii 286) z oceny `ruleSigns` dla bieżącego stanu; typ `NextLine` nad nią opisuje „Potem” jako „the rule that wins in the judgement of `ruleSigns`”.
- Przewijanie stanu o zadaną liczbę minut robi dziś `advanceMinutes` w `src/browser/sim/game.ts` (około linii 893); po drodze wykonuje też odkrycia, które zmieniają Zrozumienie i mogą dopisać regułę do kopii programu.
- Symulacja zaczyna następną czynność w tej samej minucie, w której kończy się poprzednia, także na starcie przejścia i po rozstrzygnięciu walki (`finishMinute` i `newMapRun` w `src/browser/sim/run.ts`), więc poza minutami napadu i stanem po końcu przejścia zawsze trwa jakaś czynność.
- Czekanie („Czeka — żadna reguła nie pasuje”) jest w symulacji czynnością jednominutową (`waitMinutes: 1` w `src/browser/sim/data/balance.ts`), więc przy czekaniu „Potem” pokazuje wybór następnej minuty gry.
- Wiersze rysują `src/browser/view/now-rows.tsx` i `src/browser/view/now-lines.ts`; podświetlenie reguły wygrywającej w panelu programu (D-308) zostaje przy bieżącej minucie.
- Testy, które dziś trzymają „Potem” przy regule wygrywającej teraz, stoją m.in. w `tests/sim/rule-signs.test.mjs`.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- **D-335 — What does „Potem” say on the screen of a map run?** (zmieniana przez to zadanie). Obecne brzmienie: „Under „Teraz” the row „Potem” holds the word „Potem”, the icon and the action of the program rule that wins now and at its right its number, such as „reguła 2.1”; in the minutes of an attack that rule is the combat rule the turn would choose, as D-309 gives, and while no rule wins the row reads „żadna reguła nie pasuje — postać stanie” in the role `warning`. The row says the state of the current game minute, which may change before the action in progress ends, and on the screen after the end of a map run it names the rule that wins at the stopped game minute, as the background `rule-winning` does (D-308).” Zmiana, jak nazwały ją wybrane drogi: „Potem” nazywa regułę, którą program wybierze po końcu czynności w toku, policzoną na przewiniętej kopii stanu; przy napadzie, odkryciu, śmierci albo ukończeniu mapy przed tym końcem — regułę wygrywającą teraz; w minucie rozstrzygnięcia walki — regułę czynności zaczętej po walce. Zdanie „The row says the state of the current game minute, which may change before the action in progress ends” odpada, a z uzasadnienia odpada „so the two never disagree” — panel mówi „teraz”, „Potem” mówi „po tej czynności”, więc „Potem” i tło `rule-winning` mogą wskazywać różne reguły. Pozostałe minuty napadu i ekran po końcu przejścia bez zmian.
- **D-308 — What state does a program rule show during a map run?** (bez zmian; tło `rule-winning` dalej mówi o bieżącej minucie). Brzmienie: „During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning` and the rule whose action is being carried out, where it is another rule, on the background `rule-running` […]”.
- **D-309 — What do the signs of a program rule show in the minutes of an attack?** (bez zmian). Brzmienie: „In the minutes of an attack, from the minute of the attack to the resolving of its turns, the signs of the copy show what the first combat turn would choose now, at the health of the mage and of the creature as they stand […]”.
- **D-22 — Where does the simulation's randomness come from?** (bez zmian; na niej stoi dokładność zapowiedzi). Brzmienie: „Every random draw of the simulation comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw — attacks, gathering, the map's layout and wandering among them […]”.
- **D-20 — What interrupts the character's action in progress?** (bez zmian). Brzmienie: „An attack interrupts the character's action still in progress, and that action is lost; a change of the program or the condition of another program rule leaves that action running. […]”.
- **D-118 — When does the player learn what the world holds?** (bez zmian; odkrycie zatrzymuje czas gry i dlatego zapowiedź go nie wyprzedza). Brzmienie: „[…] every other action, item, condition, creature and branch enters the Understanding only when discovered in play […]. When something is discovered, game time stops by itself.”
- Inwariant **rule-state-from-pick** (bez zmian w brzmieniu; zapowiedź dalej pochodzi z funkcji symulacji, która wybiera regułę): „The background, the bar and the reason a program rule or rule group shows, and what „Teraz” and „Potem” name, come from the function of the simulation that picks the rule a character carries out […]”.

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-08

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | „Potem” pokazuje regułę, którą program faktycznie wybierze po końcu bieżącej czynności (przewinięta kopia stanu); panel mówi „teraz”, „Potem” mówi „po tej czynności”. | sentence of D-335 | pytanie 1 pod *Questions to settle* | czy przepisać D-335 i jego uzasadnienie „so the two never disagree”, czy zostawić je i dopisać wyjątek |
| 2 | Gdy przed końcem czynności wypadnie napad albo odkrycie, wiersz pokazuje to co dziś (regułę wygrywającą teraz), nic nie zdradza. | sentence of D-335 | pytanie 2 pod *Questions to settle* | czy zapowiedź ma przewijać stan przez napad i odkrycie, zdradzając je przed czasem |
| 3 | Gdy przejście skończy się śmiercią albo ukończeniem mapy przed końcem czynności, „Potem” pokazuje regułę wygrywającą teraz — nic nie zdradza. | sentence of D-335 | pytanie 3 pod *Questions to settle* | czy zapowiedź zdradza śmierć albo ukończenie mapy przed czasem |
| 4 | W minucie rozstrzygnięcia walki „Potem” mówi, co nastąpi po tym, co stoi w „Teraz”: czynność zaczętą po walce. | sentence of D-335 | pytanie 4 pod *Questions to settle* | czy w minucie rozstrzygnięcia walki „Potem” przeskakuje czynność, której „Teraz” jeszcze nie pokazuje |

## Out of scope

none
