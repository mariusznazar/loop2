---
title: "Wprawa za mapę dla każdej postaci osobno"
status: draft
created: 2026-12-10
updated: 2026-12-10
tags: [zadanie]
related: ["the project's note", "the project plan", "the project definition"]
---

# Wprawa za mapę dla każdej postaci osobno

Status: ready for cycle
Project relation: plan item: plan_projektu_3_loop2.md — wprawa-za-mape-dla-postaci
Defect introduced by: none

## Description

### Need

- Mariusz po przejściu gry 6.12 (uwaga 15, cytat z tła definicji projektu): „widzę jeden problem zasadniczy przy rozwijaniu postaci - kiedy jedna postać przejdzie powiedzmy 5 map - kolejna postać nie może na tych mapach zdobyć wprawy i można ją jedynie zapuścić w pętlę - zastanawiam się czy to jest ok i czy to nie powinno być jednak tak, że każda postać przechodzi poszczególne mapy na własny rachunek i za pierwsze przejście dostaje wprawę”.
- Dziś wprawę płaci tylko pierwsze rozwiązanie mapy przez którąkolwiek postać konta (D-189), a pętla zarobkowa idzie na każdej mapie rozwiązanej przez konto (D-239, D-243), więc każda kolejna postać rośnie na mapach rozwiązanych przez inne postacie tylko w pętli.
- Projekt 3 dodaje drugi archetyp, rzemieślnika, a jego cel wymienia „wprawę zdobywaną przez każdą postać na każdej mapie osobno”: rzemieślnik ma móc zacząć od Skraju lasu albo wejść od razu na trudniejszą mapę i rosnąć na mapach, które mag już rozwiązał (definicja, In scope, punkt 2).
- Zadanie 4 planu (spotkanie rzemieślnika) zależy od tego zadania.

### To do

1. Ręczne przejście mapy płaci wprawę postaci, która je robi, w minucie domknięcia, które pierwszy raz rozwiązuje tę mapę przez tę postać, także na mapie, którą wcześniej rozwiązała inna postać konta; ręczne przejście mapy, którą ta postać już rozwiązała, gdy przejście się zaczyna — także „Restart” po domknięciu — wprawy nie płaci, bez względu na to, która postać rozwiązała mapę pierwsza.
2. Postać puszcza pętlę zarobkową tylko na mapie, którą sama rozwiązała: „Puść w pętlę” stoi w sekcji „Kto idzie” karty mapy tylko przy takiej postaci, a gra odmawia startu pętli postaci, która tej mapy nie rozwiązała.
3. Karta mapy pokazuje przy każdej postaci w sekcji „Kto idzie”, na każdej mapie, która stoi na ekranie Mapy, i w obu stanach, linię w roli `text-secondary` zaraz nad „Wejdź”, pod „Wejdzie: …” i ostrzeżeniem przyciętego planu: u postaci, która tej mapy jeszcze nie rozwiązała, „Za pierwsze rozwiązanie tej mapy dostanie wprawę.”, a u postaci, która ją już rozwiązała, „Tę mapę już rozwiązała: przejście nie da jej wprawy.”; przykład: Las rozwiązał mag, a rzemieślnik jeszcze nie — na karcie Lasu u rzemieślnika stoi pierwsze zdanie, u maga drugie.
4. Ekran ręcznego przejścia mapy, którą ta postać już rozwiązała, pokazuje od minuty zero do „Restart” albo „Zakończ”, w miejscu i roli dzisiejszego zdania D-215 (pod wierszem ciała i plecakiem, nad linią wprawy przejścia, w `text-secondary`), zdanie „Ta postać już rozwiązała tę mapę: to przejście nie płaci wprawy; zapas bierze ze skrzynki i wynosi do niej jak każde inne.” w miejsce dzisiejszego „Mapa jest już rozwiązana: …”, i linię wprawy w brzmieniu „Wprawa zebrana w tym przejściu, która nie wejdzie do umiejętności: …” (D-201); przejście mapy rozwiązanej przez inną postać, a nie przez tę, nie ma tego zdania i pokazuje zwykłą linię „Wprawa w tym przejściu: …”.
5. Po wczytaniu zapisu gry każda postać pamięta, które mapy sama rozwiązała, a przejście wczytane z zapisu płaci albo nie płaci wprawy tak, jak płaciłoby bez zapisu.
6. Śmierć postaci, także śmierć bez użycia wskrzeszenia, która zabiera całą wprawę i wykupione stopnie i podnosi numer pokolenia (D-190), zostawia postaci zapis map, które sama rozwiązała: na tych mapach jej ręczne przejście dalej nie płaci wprawy, a „Puść w pętlę” dalej stoi przy niej.
7. Przyrząd balansu liczy wprawę i pętle zarobkowe tak jak gra po tej zmianie (niezmiennik `instrument-game-agreement`), a jego tryby, które puszczają pętlę zarobkową, dalej ją puszczają; przejścia, o których skill przyrządu balansu (`.claude/skills/loop2-balance/SKILL.md`, sekcja „Measuring whether each map can be solved with what the maps before it gave”) mówi „A manual run pays no practice” i „Runs of a fed attempt pay no practice”, dalej wprawy nie płacą.
8. Skill grania w grę (`.claude/skills/loop2-play/SKILL.md`) mówi, jak złożyć stan gry z pętlą zarobkową po tej zmianie, tam gdzie dziś każe dopisać mapę do map rozwiązanych konta (akapit „A character in an earning loop, and the report of a return.”, zdanie „The button „Puść w pętlę” stands only on a solved map, and a new account has none, so compose it: add the map to `solvedMaps` of the state”, około wiersza 343).
9. Skill grania w grę dostaje zasadę z D-347 w brzmieniu projektowanym przez definicję: zaraz po zauważeniu błędu, przed jakimkolwiek odświeżeniem strony, i na końcu sprawdzenia agent zapisuje całą konsolę przeglądarki i całą kronikę, przewiniętą do najstarszego wpisu, bez filtra, do pliku w `.runs/checks/`, poza zapisem cyklu zadania, i dopiero potem kasuje pliki `.playwright-mcp/console-*.log`, które zostawił Playwright MCP; skill podaje wywołania, które dają całą konsolę — najniższy poziom, `debug`, a w Playwright MCP także wszystkie wiadomości od początku sesji — a kasowanie plików konsoli stoi po zapisie, przy zdaniu sekcji „## End the check”, które dziś mówi „Delete `.playwright-cli/`, `.playwright-mcp/frames.json` and `.runs/screenshots/` when the evidence is in your report” (około wiersza 487); sprawdzenie zmiany tego zadania w przeglądarce idzie już według tej zasady.

### Acceptance criteria

- Mapy nadal otwiera konto: pierwsze rozwiązanie mapy przez drugą postać nie zwraca użycia wskrzeszenia (zwrot zostaje raz na mapę dla konta, D-190), nie zmienia znacznika „rozwiązana”, kółka stanu w katalogu ani liczników regionów (D-134, D-149, D-325).

### Questions to settle

- Co dokładnie pokazuje karta mapy przy postaci w „Kto idzie” o tym, czy jej przejście da jeszcze wprawę: w obu stanach przy każdej postaci, tylko przy postaci, która mapę już rozwiązała, czy tylko na mapie rozwiązanej przez konto — i jakimi słowami, w jakiej roli, w którym miejscu?
  - Answer: linia przy każdej postaci, na każdej otwartej mapie, w obu stanach, w `text-secondary`, zaraz nad „Wejdź” (pod „Wejdzie: …” i ostrzeżeniem przyciętego planu): u postaci, która mapy nie rozwiązała, „Za pierwsze rozwiązanie tej mapy dostanie wprawę.”, u postaci, która ją rozwiązała, „Tę mapę już rozwiązała: przejście nie da jej wprawy.”. Na Lesie, który rozwiązał mag, a rzemieślnik jeszcze nie: u rzemieślnika pierwsze zdanie, u maga drugie. Koszt, który pytanie podało: jedna linia więcej przy każdej postaci, także na mapie, której nikt nie rozwiązał, gdzie mówi rzecz oczywistą; odwrócenie później tanie (zmiana tekstu i testu widoku). Słaby punkt podany w rekomendacji: na świeżej mapie wszystkie postacie mają tę samą, oczywistą linię.
  - Not chosen:
    - linia tylko u postaci, która mapę już rozwiązała („Tę mapę już rozwiązała: przejście nie da jej wprawy.”), a brak linii znaczy, że wprawę dostanie — mniej tekstu; czego brakuje do celu: cel zadania w planie mówi, że karta pokazuje „przy każdej postaci, czy ta postać dostanie jeszcze za nią wprawę”, a przy postaci bez linii gracz musi sam wywnioskować odpowiedź z braku; odwrócenie tanie
    - obie linie, ale tylko na mapie, którą konto już rozwiązało (karta z „rozwiązana”), a na mapie nierozwiązanej nic — brak linii tam, gdzie każda postać i tak dostaje wprawę; czego brakuje do celu: na mapie nierozwiązanej nie ma odpowiedzi „przy każdej postaci”; odwrócenie tanie
  - Source: human — Mariusz przez doradcę dnia, który rozstrzyga to doprecyzowanie w jego imieniu z jego ustalenia, 2026-12-10, odpowiedź na pakiet rundy 1 (pytanie T1 Q1, droga a, rekomendowana): „WSZYSTKIE REKOMENDACJE I WSZYSTKIE ODPOWIEDZI Z CZĘŚCI C PRZYJĘTE, POZA:” — wyjątki dotyczą T4 Q2, T2 Q3, T6 Q3 i T6 Q5, żaden nie dotyczy zadania 1; pytanie i drogi w rozmowie doprecyzowania `.runs/project-refinement/wprawa-za-mape-dla-postaci.md` repozytorium loop2, Q1
- Jak brzmi zdanie na ekranie ręcznego przejścia mapy, którą ta postać już rozwiązała, skoro dzisiejsze „Mapa jest już rozwiązana: to przejście nie płaci wprawy; …” (D-215) stoi przy mapie rozwiązanej przez konto, a po zmianie mapa rozwiązana przez inną postać wprawę płaci?
  - Answer: nowe brzmienie, w tym samym miejscu i roli (`text-secondary`): „Ta postać już rozwiązała tę mapę: to przejście nie płaci wprawy; zapas bierze ze skrzynki i wynosi do niej jak każde inne.”. Koszt, który pytanie podało: zmiana tekstu, testu widoku i D-215; odwrócenie tanie. Słaby punkt podany w rekomendacji: zdanie jest o kilka słów dłuższe na ekranie, na którym linii i tak jest dużo.
  - Not chosen:
    - dzisiejsze brzmienie „Mapa jest już rozwiązana: …” bez zmiany — nic do zrobienia; czego brakuje: zdanie podaje powód, który już nie decyduje — gracz widzi „rozwiązana” na karcie Lasu także wtedy, gdy rzemieślnik dostaje tam wprawę, więc „Mapa jest już rozwiązana” nie tłumaczy, czemu przejście maga nie płaci; odwrócenie tanie
  - Source: human — Mariusz przez doradcę dnia, 2026-12-10, odpowiedź na pakiet rundy 1 (pytanie T1 Q2, droga a, rekomendowana), te same słowa co przy pierwszym pytaniu; pytanie i drogi w rozmowie doprecyzowania, Q2
- Czy postać, której śmierć bez użycia wskrzeszenia zabrała całą wprawę i wykupione stopnie (D-190), zachowuje zapis map, które sama rozwiązała?
  - Answer: tak — zapis map, które postać sama rozwiązała, zostaje po jej śmierci; na tych mapach jej ręczne przejście dalej nie płaci wprawy, a pętlę dalej może tam puścić. Odpowiedź wzięta z zatwierdzonych źródeł, cytatami:
    - projektowany wpis „(new) — Whose first completion of a map pays practice?”: „a manual map run pays its practice to its character at that character's first completion of that map, once for each character and each map. A manual map run of a map its character has already completed pays no practice, whichever character completed the map first.”
    - projektowany wpis „(new) — On which maps may a character run an earning loop?”: „A character runs an earning loop only on a map it has completed itself.”
    - słownik, „generation number”: „A generation number is a count kept at a character that grows by one at a death that takes the character's practice because no use of the resurrection is left, and at no other, the death of a character with no practice included, the character staying the same character with the number the game gave it at its creation (D-56).”
    - D-190, który definicja zostawia bez zmiany („Touched parts and decisions”: „bez zmiany: D-134, D-149 (mapa rozwiązana i otwierana dla konta), D-190 (zwrot użycia wskrzeszenia raz na mapę dla konta)”): „when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged […]. The programs, the chest, the Understanding and the solved maps survive every death;”
    - Rozumowanie, część odpowiedzi pokazanej człowiekowi razem z cytatami: postać pokolenia 2 jest tą samą postacią (słownik), która mapę już rozwiązała; wprawę za pierwsze rozwiązanie płaci się „once for each character and each map” (projektowany wpis), a lista tego, co zabiera taka śmierć w D-190, nie wymienia rozwiązanych map. Granica źródła: „the solved maps” z D-190 to mapy konta (słownik „solved map”), więc odpowiedź stoi na dwóch projektowanych wpisach i słowniku, z D-190 jako listą tego, co zabiera taka śmierć; żadne zdanie źródeł nie mówi wprost o zapisie map postaci przy śmierci.
  - Not chosen:
    - śmierć bez użycia wskrzeszenia czyści też zapis map postaci: pokolenie 2 dostaje wprawę za ponowne pierwsze rozwiązanie każdej mapy i traci prawo do pętli na nich, aż je rozwiąże znowu — droga nazwana w pokazanej odpowiedzi („Route of way b”), nie przedstawiona jako wybór; wymagałaby zmiany projektowanego wpisu („once for each character and each map”) przez zmianę definicji i jej ponowne zatwierdzenie (WAY-118) oraz zmiany D-190 za zgodą człowieka (WAY-313, WAY-314); reset stałby się łagodniejszy, bo wprawę dałoby się odzyskać ręcznie, przewijając czas, a surowszy dla pętli, które po śmierci stają; odwrócenie kosztowne
  - Source: definicja the project definition, sha256 15ca430f6396, fingerprint 46c8f5ca, zatwierdzona Mariusz 2026-12-10 — projektowane wpisy „(new) — Whose first completion of a map pays practice?” (pierwszy akapit) i „(new) — On which maps may a character run an earning loop?” (pierwszy akapit), „Touched parts and decisions”, pierwszy punkt; `foundations/glossary.md` w loop2, rewizja 432adf8d, „generation number” (wiersz 217) i „solved map” (wiersz 148); `foundations/decisions.md`, rewizja 432adf8d, D-190, pierwszy akapit. Odpowiedź z cytatów przyjęta, nie skreślona: human — Mariusz przez doradcę dnia, 2026-12-10, odpowiedź na pakiet rundy 1 (część C, T1 Q3): „WSZYSTKIE REKOMENDACJE I WSZYSTKIE ODPOWIEDZI Z CZĘŚCI C PRZYJĘTE, POZA:” — wyjątki nie dotyczą zadania 1

## Context

- Gra dziś trzyma jedną listę map rozwiązanych dla całej gry (`solvedMaps` w `src/browser/sim/types.ts:679`, rewizja 432adf8d), a przejście dostaje przy starcie znacznik „mapa rozwiązana” z tej listy (`src/browser/sim/game.ts:345`, funkcja `startRun`).
- Ten sam znacznik przejścia decyduje dziś o dwóch rzeczach: wprawie płaconej przy domknięciu (`src/browser/sim/game.ts:1041`) i zwrocie użycia wskrzeszenia za pierwsze rozwiązanie mapy (`settleCompletion`, `src/browser/sim/game.ts:776`); po zmianie wprawa idzie za postacią, a zwrot użycia zostaje przy koncie.
- Mapa wchodzi do listy map rozwiązanych konta już w minucie domknięcia (`src/browser/sim/game.ts:1037`, rewizja 432adf8d), a zwrot użycia wskrzeszenia rozlicza się później, przy odczycie zegara (`settleCompletion` wołane w `src/browser/view/clock.ts:99`), więc w chwili rozliczenia lista konta zawsze ma już tę mapę: o zwrocie rozstrzyga tylko stan konta wzięty przy starcie przejścia, a sam znacznik map rozwiązanych przez postać zwróciłby użycie drugi raz przy pierwszym rozwiązaniu tej mapy przez drugą postać; przejście niesie więc oba stany ze startu, także po wczytaniu zapisu.
- Start pętli zarobkowej odmawia dziś mapy spoza listy map rozwiązanych konta (`startLoop`, `src/browser/sim/loop.ts:128`).
- Wczytanie zapisu odrzuca dziś przejście, którego znacznik nie zgadza się z listą map rozwiązanych konta (`mapRun`, `src/browser/sim/saved-game.ts:1652`), i pętlę zarobkową na mapie spoza tej listy (`earningLoop`, `src/browser/sim/saved-game.ts:1712`).
- Zdanie D-215 stoi w stałej `SOLVED_RUN_TEXT` w `src/browser/view/trip-lines.ts:76`.
- Przyrząd balansu składa stany z listą map rozwiązanych konta, także po to, żeby gra puściła pętlę: `makeState` w `balance/engine.mjs:159`, `balance/loop.mjs:66`, `stockState` w `balance/stock.mjs:64`, a tryb kampanii czyta tę listę w `balance/campaign.mjs`; każdy stan przyrządu ma jedną postać, „Mag” (`balance/engine.mjs:172`).
- Gdy postać nie ma tych map przy sobie, `balance/loop.mjs` głośno odmawia (rzuca błąd po odmowie startu pętli, `balance/loop.mjs:87`), a `stockState` nie zgłasza nic: przejścia próby karmionej zaczęłyby płacić wprawę i przesunęłyby pomiar `progression` bez żadnego błędu.
- Obie przeglądarki agenta dają domyślnie konsolę bez wiadomości poziomu `debug`: `playwright-cli console [min-level]` — „defaults to "info"” (playwright-cli 0.1.22), a narzędzie Playwright MCP `browser_console_messages` ma `level` z domyślnym `info` i `all` z domyślnym `false`, czyli tylko wiadomości od ostatniego przejścia strony (opis parametrów narzędzia, odczyt 2026-12-10).
- Niezmiennik `solved-map-manual-run` cytują dziś testy w `tests/sim/trip.test.mjs` (wiersze 621, 643, 680) i `tests/sim/saved-game.test.mjs:2298`, a `instrument-game-agreement` testy w `tests/balance/agreement.test.mjs`.
- Zmiana kształtu zapisu podnosi jego wersję, więc po wdrożeniu gra odrzuca dotychczasowy zapis i zaczyna od nowa (D-206), co definicja przyjmuje w „Out of scope” („Migracje zapisu gry: po wdrożeniu zmiany kształtu zapisu gra dalej zaczyna się od nowa”); konto z przywilejem poprzedniego zapisu dociąga z niego programy (D-401).
- `.runs/` i `.playwright-mcp/` są w `.gitignore` repozytorium.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Plan przypisuje temu zadaniu realizację i zapis czterech projektowanych wpisów (the project plan, „Projected entries”): „(new) — Whose first completion of a map pays practice?”, „(new) — On which maps may a character run an earning loop?”, D-347 i niezmiennik `solved-map-manual-run`.

Definicja (the project definition, „Touched parts and decisions”): „Zadanie, które wpisze do fundamentu projektowany wpis, poprawia w tej samej zmianie każdą decyzję wymienioną przy nim: zdanie, które odpowiadało na pytanie nowego wpisu mimochodem, przechodzi do nowego wpisu i znika ze starej decyzji, a jej *Verification* i *Rationale* idą za nim.” Przy wpisach tego zadania wymienia:

- „przy „Whose first completion of a map pays practice?”: D-189 (wprawa raz na mapę dla gracza; także zdanie *Rationale* o pętli), D-194, D-214, D-215, D-201 (linia wprawy, która nie wejdzie do umiejętności), D-329 (co stoi przy postaci w „Kto idzie” — dochodzi informacja o wprawie); bez zmiany: D-134, D-149 (mapa rozwiązana i otwierana dla konta), D-190 (zwrot użycia wskrzeszenia raz na mapę dla konta);”
- „przy „On which maps may a character run an earning loop?”: D-239 („An earning loop goes only on a solved map”), D-243 („Puść w pętlę” przy każdej postaci);”
- „przy D-347: D-382 (*Rationale* powołuje się na ryzyko z D-347, które zostaje);”
- „bez zmiany, ale projekt na nich stoi: … D-206 (zapis innej wersji odrzucany).”
- Niezmienniki, które projekt może naruszyć, wśród nich: „`solved-map-manual-run` (przejście rozwiązanej mapy nie dodaje wprawy żadnej postaci), `loop-practice-payment`, … `instrument-game-agreement` (przyrząd i gra dają tę samą wprawę — wprawa liczona dla postaci), `save-version`”.

### Projected entries (the project definition, „Projected foundation changes”, fingerprint 46c8f5ca)

#### (new) — Whose first completion of a map pays practice?

A map opens for the whole account at its first completion by any of the account's characters, and a manual map run pays its practice to its character at that character's first completion of that map, once for each character and each map. A manual map run of a map its character has already completed pays no practice, whichever character completed the map first.

The card of a map shows at each character whether its completion would still pay practice.

- **Scope:** simulation · browser-view
- **Based on:** none
- **Relations:** TODO
- **Verification:** TODO
- **Origin:** none

*Rationale:* A second character could gain no practice on the maps the first one had solved and could only be put in an earning loop there; each character goes through the maps on its own account and is paid for its own first completion. The maps stay open for the account, so a new character may start from the first map or go straight to a harder one. The return of a use of the resurrection stays once for each map for the account (D-190), so that a new character does not draw it again.
*Rejected:* each character opening the ladder for itself from the first map — the catalog of maps, the earning loops and the opening of maps counted for each character, a second character going through the same maps from the start, and a change dear to undo; practice paid once for each map for the player, whichever character completes it — a second character can only be put in an earning loop on the maps another solved.

> **Meaning (pl):** Mapy otwiera konto, a wprawę płaci pierwsze rozwiązanie mapy przez każdą postać osobno; przejście mapy, którą ta postać już rozwiązała, wprawy nie płaci, a karta mapy mówi przy postaci, czy ją jeszcze dostanie.

#### (new) — On which maps may a character run an earning loop?

A character runs an earning loop only on a map it has completed itself.

„Puść w pętlę” stands in the section „Kto idzie” of the card of a map only at such a character.

- **Scope:** simulation · browser-view
- **Based on:** none
- **Relations:** TODO
- **Verification:** TODO
- **Origin:** none

*Rationale:* Each character goes through the maps on its own account: it solves a map by hand first, with the practice of that first completion, and earns on it in a loop only after that.
*Rejected:* an earning loop on every map the account has solved — a character could grow in earning loops alone, never solving a map itself.

> **Meaning (pl):** Postać puszcza pętlę zarobkową tylko na mapie, którą sama rozwiązała.

#### D-347 — How does an agent learn what went wrong in the game running in the browser?

An agent learns what went wrong in the game running in the browser from what a player reads, the screen and the chronicle, and from the browser's console, through the browser it operates, with no outside service. An exception in the game shows on the screen as a sentence that something broke and goes to the console.

The chronicle and the console the page shows live until the page is reloaded, and a console file the browser tool writes lives until it is deleted. Right after it notices an error, before any reload, and at the end of a check, the agent saves the browser's whole console and the whole chronicle, scrolled to its oldest entry with no filter, to a file under `.runs/checks/`, outside the record of a task cycle, where it lives until the end of the task's cycle, and only after that save deletes the files `.playwright-mcp/console-*.log` that Playwright MCP left.

- **Scope:** browser-view, agent-workflow
- **Based on:** playwright-cli-console-messages · TODO — Playwright CLI 0.1.22 writing every console line to `.playwright-cli/console-*.log` and Playwright MCP writing `.playwright-mcp/console-*.log`, read in the code of `playwright-core` and in a trial on 2026-12-09, with no source in the tools' documentation
- **Relations:** derives from D-417 · derives from D-323 · derives from D-253
- **Verification:** tests: an exception in the game, an error or a rejection no code handled, showing on the screen as the sentence of D-323 and leaving its line in the console. An agent compares a change with the part no test holds:
  - complies: an agent checking a change at 16× through Playwright CLI reading under „Passa” in the chronicle why the streak fell, and reading in the console the line of an error no code handled (D-253); an agent that sees an error saving the console and the chronicle under `.runs/checks/` before it reloads the page, and deleting `.playwright-mcp/console-*.log` after that
  - violates: Sentry or GlitchTip added to the game; a saved console or chronicle placed in the directory of a task cycle's record; a check that reloads the page after an error before saving the console and the chronicle
- **Origin:** none

*Rationale* i *Rejected* projektowanego wpisu stoją w definicji pod tym nagłówkiem i cykl przenosi je stamtąd w całości.

> **Meaning (pl):** Agent dowiaduje się, co poszło nie tak, z ekranu, kroniki i konsoli swojej przeglądarki; kronika i konsola żyją do odświeżenia strony, więc zaraz po zauważeniu błędu, przed odświeżeniem, i na końcu sprawdzenia agent zapisuje całą konsolę i całą kronikę do pliku w `.runs/checks/`, poza zapisem cyklu zadania, który żyje do końca cyklu, i dopiero potem kasuje pliki konsoli zostawione przez Playwright MCP.

#### Invariant solved-map-manual-run

A manual map run of a map its character has already completed when the map run starts adds no practice to any character skill.

- **Method:** review
- **Rests on:** none
- **Derives from:** D-214 · TODO — Whose first completion of a map pays practice?, projected in the project definition
- **Part:** every
- **Violated:** no

> **Meaning (pl):** Ręczne przejście mapy, którą jego postać już rozwiązała, nie dodaje wprawy żadnej umiejętności.

- `Method: review` stoi w projektowanym wpisie z reguły procesu dla każdego niezmiennika projektowanego w definicji, nie z wyboru metody (`.the-way/elements/invariants/skill/SKILL.md`, sekcja „Projected mode”, rewizja c81d2fa3): „Step 3: *Method* reads `review`; the task that writes the invariant turns it to `test` with the test, where a cheap test can check the sentence”. Zdanie niezmiennika sprawdzają dziś tanie testy, więc cykl tego zadania zapisuje niezmiennik z `Method: test` i zostawia albo przepisuje na nowe zdanie testy, które go cytują, tak żeby testy skończonej zmiany, które cytują niezmiennik, sprawdzały jego nowe zdanie.

### Current foundation (foundations/ w loop2, rewizja 432adf8d)

- D-189 — What pays, and what takes from the chest? — zmienia go wpis „Whose first completion of a map pays practice?”: „A manual map run that first solves its map pays practice once per map for the player, whichever character completes it; a manual run of a solved map pays no practice; every run pays loot only on completion, an earning-loop run included; a run that ends in death pays neither loot nor practice. Earned loot reaches the chest on completion; practice earned during an earning loop is gathered there and added to the character skills when the player takes it with „Odbierz”, which adds all of it, the map run going on included, and leaves the backpack and the earning loop as they are, and when the earning loop stops, including practice from a run stopped before its completion without death. A manual map run of a map already solved takes its equipment from the chest and brings its loot out to it as every other map run does (D-179), and pays no practice.”
- D-194 — When does a manual map run pay its practice to its character? — zmienia go ten sam wpis: „A manual map run holds the practice it gathers separately by character skill and pays all of it once to the character making the run in the game minute of the completion that first solves its map, while a manual run of a solved map keeps its practice with the run. A run cut short by „Restart” or „Zakończ” before completion leaves the character’s practice and bought ranks as they were.”
- D-214 — When is a map run a manual run of a solved map? — zmienia go ten sam wpis: „A manual map run is a manual run of a solved map by the state of its map when that map run starts, and it stays one to its end, on the screen after its end and after a load. A map run restart after the completion that solved the map is such a run: it takes its equipment from the chest and pays no practice.”
- D-215 — Where does the player read that a manual run of a solved map pays no practice? — zmienia go ten sam wpis: „On the screen of a manual run of a solved map, from game minute zero until „Restart” or „Zakończ”, below the body row and the backpack and above the line of the practice of the run (D-201), the line „Mapa jest już rozwiązana: to przejście nie płaci wprawy; zapas bierze ze skrzynki i wynosi do niej jak każde inne.” stands in `text-secondary`.” Zmiana, którą robi zadanie (odpowiedź na drugie pytanie w „Questions to settle”): zdanie stoi na ekranie ręcznego przejścia mapy, którą jego postać już rozwiązała, w tym samym miejscu i roli, w brzmieniu „Ta postać już rozwiązała tę mapę: to przejście nie płaci wprawy; zapas bierze ze skrzynki i wynosi do niej jak każde inne.”.
- D-201 — What does the map-run view show of its practice? — zmienia go ten sam wpis: „Below the body row the map-run view shows a line in the role `text`, „Wprawa w tym przejściu: {umiejętność} +{n} · …”, listing the skills with positive practice gathered in that run. On a manual run of a solved map, which pays no practice (D-189), the line reads „Wprawa zebrana w tym przejściu, która nie wejdzie do umiejętności: {umiejętność} +{n} · …” in the role `text-secondary` instead. Zero-valued skills and the line at zero are absent, and the positive line remains after death and completion until „Restart” or „Zakończ”.”
- D-329 — What stands at each character in the section „Kto idzie”, and in what order? — zmienia go ten sam wpis (dochodzi informacja o wprawie): „At each character in the section „Kto idzie” stand, from the top, the name as a link to the screen Postać, the line of the resurrection and, at a character in an earning loop, the line of the earning loop, „Program:” with its list and, beside it, the judging remembered for the program it shows (D-440), „Wejdzie: …” in `text-secondary` always, „Wejdzie: nic” included, the warning of a clipped plan, „Wejdź” and „Puść w pętlę” with the warning of an empty list „Wynieś” beside „Puść w pętlę” (D-326) and the warning of seeds left unsolved above it (D-243), with the button of a judging beside them, and under them the result of a judging while it stands, the characters standing in the order of D-54. „Wejdź” opens the screen of the map run and „Puść w pętlę” leaves the player on the card. A team with no character has in the section the sentence „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.”” Zmiana, którą robi zadanie (odpowiedź na pierwsze pytanie w „Questions to settle”): przy każdej postaci, w obu stanach, między ostrzeżeniem przyciętego planu a „Wejdź” dochodzi linia w `text-secondary` — „Za pierwsze rozwiązanie tej mapy dostanie wprawę.” u postaci, która mapy nie rozwiązała, „Tę mapę już rozwiązała: przejście nie da jej wprawy.” u postaci, która ją rozwiązała — a „Puść w pętlę” stoi tylko przy postaci, która mapę sama rozwiązała (wpis „On which maps may a character run an earning loop?”).
- D-239 — How fast does the earning loop go? — zmienia go wpis „On which maps may a character run an earning loop?”: „An earning loop goes only on a solved map, one game minute per real minute, and the speed control does not reach it, while a manual map run may be fast-forwarded. Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on. Solving a map unlocks its earning loop without certifying that the chosen program survives every seed.”
- D-243 — How does the player start an earning loop? — zmienia go ten sam wpis: „The player starts an earning loop with „Puść w pętlę”, which stands at each character in the section „Kto idzie” of the card of each solved map, beside „Wejdź”, and takes the program of that character's list „Program:”, which its click first judges anew (D-439). For that list the start counts as a send: the program becomes the one the character used last and the one with which a character last entered a map, and the pick clears. At a character in an earning loop „Wejdź” and „Puść w pętlę” are inactive, and the player stops the earning loop first.”
- D-347 — How does an agent learn what went wrong in the game running in the browser? — dziś: „An agent learns what went wrong in the game running in the browser from what a player reads, the screen and the chronicle, and from the browser's console, through the browser it operates, with no outside service. An exception in the game shows on the screen as a sentence that something broke and goes to the console.”; zadanie zapisuje go w brzmieniu projektowanym wyżej.
- D-382 — How does the list of the chronicle draw a chronicle that grows through a long map run? — bez zmiany; jego *Rationale* powołuje się na ryzyko z D-347, które zostaje.
- D-134 — Where does the player see that a map is solved? — bez zmiany: „From the first completion of a map by any of the player's characters, the list and the card on the screen Mapy show that map as „rozwiązana”: the card by that word in the role `positive`, the row of the list by its state circle filled (D-331).”
- D-149 — When does the game offer a map opened by another map? — bez zmiany: „A map whose opening map is still unsolved is absent from the screen Mapy, and from the opening map’s first completion it stands there with its card for every character. … The same availability determined from the game’s solved maps governs sending in the simulation, and a map that requires an unsolved opening map refuses a send.”
- D-190 — What does a character's death take? — bez zmiany: „A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, … The programs, the chest, the Understanding and the solved maps survive every death; …” oraz „The first completion of a map the account has not solved yet returns one use at once while the stock is not full, once for each map, the clock running on as it was, and a full stock stays full.”; trzecie pytanie w „Questions to settle” opiera na nim, bez zmiany, odpowiedź, że zapis map rozwiązanych przez postać zostaje po jej śmierci.
- D-206 — What happens to a saved game state of another version? — bez zmiany: „A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one. The game discards a saved game state of any other version, loading none of it as a game, and starts the player anew; …”
- Niezmiennik `solved-map-manual-run` — dziś: „A manual map run of a map already solved when the map run starts adds no practice to any character skill.” (Method: test; Derives from: D-189 · D-214; Part: every); zadanie zapisuje go w brzmieniu projektowanym wyżej.
- Niezmiennik `instrument-game-agreement` — bez zmiany: „A map run of one seed, from one starting game state with one program and the equipment its trip plan takes from the chest, ends in the same game minute, with the same outcome, the same cause of that outcome and the same practice gained, whether it is run through the game's own functions or through the balance instrument of the part `balance-tools`.”
- Niezmiennik `loop-practice-payment` — bez zmiany: „The practice an earning loop gathers is never added to its character's skills twice, whichever of „Odbierz” and the stop of the earning loop pays it and whether the completion of the map run it was gathered in came between.”
- Niezmiennik `resurrection-renewal` — bez zmiany; jego zdanie mówi m.in.: „the first completion of a map the account has not solved, and no later completion of it, returns one use at the real moment of its settling while the stock is not full”.
- Niezmiennik `save-version` — bez zmiany: „The game loads no data from a saved game state whose version differs from the game's current version of the saved game state's shape, except the programs that an account with the previous-save privilege pulls from its previous save one by one, each accepted only through the check of the program editor.”
- Hasło słownika „solved map” — bez zmiany: „A solved map is a map on which a map run of any of the player's characters has had a completion, whether or not an earning-loop program survives every seed.”

## Settlements to record

Candidates: 2 shown, 2 accepted — 2026-12-10

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Przy każdej postaci w „Kto idzie”, na każdej otwartej mapie i w obu stanach, stoi zaraz nad „Wejdź”, pod „Wejdzie: …” i ostrzeżeniem przyciętego planu, linia w `text-secondary`: „Za pierwsze rozwiązanie tej mapy dostanie wprawę.” u postaci, która mapy nie rozwiązała, a „Tę mapę już rozwiązała: przejście nie da jej wprawy.” u postaci, która ją rozwiązała. | sentence of D-329 | pierwsze pytanie w „Questions to settle” (wybór człowieka; drogi niewybrane w jego „Not chosen”) | czy linia stoi w obu stanach, czy tylko przy postaci, która mapę rozwiązała, albo tylko na mapie rozwiązanej przez konto, jakimi słowami, w jakiej roli i w którym miejscu kolejności D-329 |
| 2 | Na ekranie ręcznego przejścia mapy, którą jego postać już rozwiązała, stoi w miejscu i roli zdania D-215 zdanie „Ta postać już rozwiązała tę mapę: to przejście nie płaci wprawy; zapas bierze ze skrzynki i wynosi do niej jak każde inne.”. | sentence of D-215 | drugie pytanie w „Questions to settle” (wybór człowieka; droga niewybrana w jego „Not chosen”) | czy zostawić dzisiejsze „Mapa jest już rozwiązana: …”, które podaje powód już nierozstrzygający, czy napisać nowe zdanie i jakie |

## Out of scope

none
