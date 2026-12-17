---
title: "loop2: przyciąć komentarze w najczęściej zmienianych plikach i przenieść regułę o komentarzach do wytycznych kodowania"
status: draft
created: 2026-12-13T15:35
updated: 2026-12-17
tags: [zadanie]
related: "the author's project note"
---

# loop2: przyciąć komentarze w najczęściej zmienianych plikach i przenieść regułę o komentarzach do wytycznych kodowania

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Komentarze w kodzie loop2 są pisane jak paragrafy: jedno zdanie na kilka–kilkanaście linii opowiada słowami, co robi kod pod spodem, z wieloma numerami decyzji, a komentarz stałej wersji zapisu gry niesie historię wersji 13–22 (`src/browser/sim/game.ts`, komentarz nad `startRun`, około linii 327; `src/browser/sim/saved-game.ts`, komentarz nad `SAVED_GAME_VERSION`, około linii 106–141; przy `origin/main` 27e72a9e).
- Odczuwa to każdy agent, który zmienia te pliki: czyta więcej, niż wymaga kod, i przy każdej zmianie kodu musi ręcznie poprawić komentarz, który po cichu rozjeżdża się z kodem, gdy tego nie zrobi.
- Wzorce rodzajów kodu są kopiowane razem z komentarzami — `game.ts` jest wzorcem modułu symulacji (D-35), `saved-game.ts` wzorcem zapisu gry (D-213) — więc styl powiela się w każdym nowym pliku.
- Dziś jedyną regułą o komentarzach całego kodu jest ostatnie zdanie D-82, decyzji o źródłach oczekiwań testów: „a comment that carries nothing the code needs is not written”; nie zatrzymało ono stylu, bo większość krytykowanych bloków powstała po nim (audyt jakości kodu z 2026-12-13, `git blame`: w `game.ts` 7 z 10 linii komentarza nad `startRun` z 2026-11-30 i 2026-12-10, w `saved-game.ts` 33 z 35 linii komentarza wersji z 2026-11-26…2026-12-10).
- Przypięty the-way (389d57f1) wymaga w `guidelines/coding.md` reguły `### Comments`, której loop2 nie ma (WAY-423; `.the-way/product-guidelines/coding/template.md`, punkt „Comments” w „What each section carries”).

### To do

1. `guidelines/coding.md` dostaje regułę `### Comments` po regule `### Size of a function and a file`, a przed `### Reformatting commits`, z polami:
   - *Decision*: D-28; *Invariant*: `none`;
   - *Good* (pytanie Q3): „Komentarz nad funkcją rozpoczynającą wyprawę w dwóch zdaniach: co zaczyna i dlaczego już na starcie zapisuje, czy ukończenie zapłaci (D-214).”;
   - *Bad* (pytanie Q3): „Komentarz prywatnej funkcji opisuje w jednym zdaniu na dziewięć linii każdą gałąź kodu pod nim, z siedmioma numerami decyzji zamiast powodów; komentarz stałej wersji wylicza, co dodała każda wersja.”;

   i z treścią szablonu po polsku: komentarz mówi, dlaczego kod jest taki, jaki jest, a nie co robi; nie opowiada historii zmian, którą trzymają git i dziennik decyzji; numer decyzji stoi obok wyjaśnienia, nigdy zamiast niego; komentarz dokumentujący funkcję stoi tylko tam, gdzie jej kontrakt nie wynika z nazwy i typów, a nie przy każdej funkcji; wzorzec rodzaju kodu spełnia regułę, bo jego komentarze są kopiowane razem z nim. Reguła dostaje też zdanie loop2 (pytanie Q2): wymaganie gry, które kod wykonuje, stoi w fundamencie, a komentarz najwyżej podaje jego numer obok powodu — bez powtarzania D-82. Reguła obejmuje cały kod, testy i skrypty też, jak każda reguła tego pliku („When to read”).
2. D-82 przestaje mówić o komentarzach w ogóle i zostaje przy swoim temacie, źródłach oczekiwań testów (pytanie Q2):
   - zdanie wiążące traci końcówkę „and a comment that carries nothing the code needs is not written”;
   - *Verification* traci punkt zgodności „a comment that tells the code something the foundation does not and the code does not say, with that information entered into the foundation in the same change”;
   - *Rationale* traci część zdania od „and the code is written so that it is understood by itself: a comment that carries information the code needs makes that information an entry of the foundation, and a comment that carries none says nothing and is not written”, więc zostaje „The foundation is where a requirement that matters for the code stands for every reader.”;
   - w `guidelines/testing.md`, reguła „Where the expected value comes from”, odchodzi „Komentarz, który niesie informację ważną dla kodu, przenosi ją do fundamentu; komentarz bez takiej informacji się nie pisze — kod ma być zrozumiały sam”; myśl, że 2 + 2 = 4 nie potrzebuje źródła, zostaje jako osobne zdanie o źródłach oczekiwań, z własnym podmiotem (np. „Oczekiwanie takie jak 2 + 2 = 4 nie potrzebuje źródła.”).
3. Komentarze każdego wzorca rodzaju kodu spełniają regułę z punktu 1 (WAY-423): `src/browser/sim/game.ts` (D-35), `src/browser/sim/saved-game.ts` (D-213), `src/browser/sim/data/resources.ts` (D-34), `src/browser/view/account-card.tsx` (D-36), `src/server/app.ts` (D-37), `src/server/passwords.ts` (D-113), `src/server/database.ts` (D-114), `src/server/session-store.ts` (D-115), `src/server/account-policy.ts` (D-116), `src/browser/account-api.ts` (D-117), `src/server/account-mail.ts` (D-162), `balance/engine.mjs` (D-437).
4. Komentarze pięciu najczęściej zmienianych plików, które nie są wzorcami, spełniają regułę z punktu 1 — w całym pliku, nie tylko w miejscach podanych niżej jako przykłady:
   - `src/browser/sim/run.ts` — np. komentarz nad `landUse`, który opisuje po kolei wszystkie gałęzie `switch`;
   - `src/browser/sim/types.ts`;
   - `src/browser/view/game-view.ts` — np. nagłówek opisujący zachowanie innych modułów, w tym zdanie zaczynające się „Every act of the player whose result changed the state”, około linii 159–191;
   - `src/browser/view/maps-screen.tsx` — np. nagłówek pliku, około linii 1–28, i odesłanie „task 6 replaces the hint” do zadania planu, które przestanie cokolwiek znaczyć;
   - `src/browser/view/program-editor.ts`.
5. Trzy drobiazgi z PR https://github.com/mariusznazar/loop2/pull/217 (scalony 2026-12-17, „Minor findings” 1–3; dopisane przez doradcę dnia w imieniu Mariusza po przyjęciu dokumentu, bo runda poprawek w #217 była wykorzystana): komentarz w `src/browser/styles.css` (ok. linii 428–430) wymienia przyciski niszczące bez „Zablokuj”, „Zacznij od zera”, „Odrzuć” i „Usuń z regułami” — według reguły z punktu 1 nie wylicza listy, tylko odsyła do D-507; test „Odbierz” (`tests/view/headquarters-screen.test.mjs`, ok. linii 2210–2232) dostaje linię `decision:` cytującą końcówkę zdania D-44 „and is the plain button in all else”; test „Zablokuj” jako przycisku niszczącego (`tests/view/accounts-screen.test.mjs`, ok. linii 349) dostaje linię `decision: D-411`.

### Acceptance criteria

- Zmiana w plikach kodu dotyka wyłącznie komentarzy: kod poza nimi stoi znak w znak, a wszystkie testy przechodzą jak przed zmianą.
- Żadne uzasadnienie nie znika: gdy komentarz łączy powtórzenie kodu z wyjaśnieniem, dlaczego, wyjaśnienie zostaje, a krótkie komentarze „dlaczego” w ciele funkcji, które już spełniają regułę, zostają bez zmian.

### Questions to settle

- Q0. Czy loop2 przyjmuje regułę o komentarzach z szablonu the-way, czy od niej odstępuje?
  - Answer: przyjmuje, w brzmieniu szablonu, w ramach decyzji przyjmującej szablony (D-28); zdanie o komentarzach z D-82 przechodzi do tej reguły — jedno źródło zamiast dwóch.
  - Source: Mariusz, notatka tego zadania z 2026-12-13, „Co zmienić”, punkt 1: „Reguła o komentarzach w `guidelines/coding.md` loop2, przez skill `the-way-maintain-coding-guidelines`, w brzmieniu z szablonu the way […] Zdanie z D-82 […] przechodzi do tej reguły — jedno źródło zamiast dwóch”.
- Q1. Którą drogą skill wytycznych kodowania prowadzi dodanie tej jednej reguły? Przypięty the-way traktuje dodanie brakującego `### Comments` jako rozszerzenie, które uruchamia kroki 2 i 3 skilla `maintain-coding-guidelines` (`.the-way/product-guidelines/coding/recognize.md`, ostatni punkt listy trybów: „the yes makes the task an extension, so steps 2 and 3 run”), a żaden z nich nie ma czego sprawdzić przy regule, której nie sprawdza narzędzie ani test.
  - Answer: droga wąska — refinement ustala tylko regułę o komentarzach (Q0, Q3), bez badania narzędzi stałych sprawdzeń, próbnego przebiegu lintera i ponownego przeglądu rodzajów kodu. To świadome odstępstwo od litery przypiętego procesu; problem procesu stoi w rejestrze problemów (klucz `problem_register` pod `the-way` w pliku lokalizacji), w sekcji „Uwagi z doprecyzowania zadań”, wpis z 2026-12-17.
  - Not chosen:
    - pełne rozszerzenie według procesu — 4–6 agentów i kilka godzin, wynik dla linterów najpewniej „bez zmian”, a każde nowe znalezisko przeglądu rodzajów to dodatkowe pytanie, czy brać je do zadania.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-17: „1 a […] Do 1: wpis do rejestru problemów procesu zrób rzeczywiście […]: rozszerzenie o regułę, której nie sprawdza żadne narzędzie, uruchamia badanie narzędzi i przegląd wszystkich rodzajów, choć nie mają czego sprawdzić. Odstępstwo nazwij w dokumencie zadania z odesłaniem do tego wpisu.”
- Q2. Co zostaje z D-82 i z odpowiadającego mu akapitu `guidelines/testing.md`, gdy reguła o komentarzach przechodzi do `guidelines/coding.md`? D-82 mówi dziś, że komentarz niosący informację przenosi ją do fundamentu i znika, a nowa reguła zostawia wyjaśnienie „dlaczego” w komentarzu, z numerem decyzji obok.
  - Answer: D-82 zawęża się do swojego tematu, źródeł oczekiwań testów — odchodzą z niej trzy miejsca o komentarzach, a z `guidelines/testing.md` zdanie, które je powtarza (punkt 2 *To do*). Słaby punkt tej drogi — że wymaganie gry mogłoby żyć wyłącznie w komentarzu poza testami — zamyka zdanie w brzmieniu reguły `### Comments` loop2, bez powtarzania D-82: wymaganie gry, które kod wykonuje, stoi w fundamencie, a komentarz najwyżej podaje jego numer obok powodu.
  - Not chosen:
    - usunąć z D-82 tylko końcówkę zdania wiążącego — *Verification*, *Rationale* i `guidelines/testing.md` dalej każą przenosić informację z komentarza do fundamentu, więc recenzent ma dwie sprzeczne miary;
    - zostawić D-82 bez zmian — dwa źródła reguły o komentarzach, które sobie przeczą.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-17: „2 a […] Do 2: słaby punkt zamyka jedno zdanie w loop2-owym brzmieniu reguły ### Comments, bez powtarzania D-82: wymaganie gry, które kod wykonuje, stoi w fundamencie, a komentarz najwyżej podaje jego numer obok powodu. Wymaganie nie żyje wtedy wyłącznie w komentarzu, także poza testami.”
- Q3. Czy reguła dostaje własne przykłady *Good* i *Bad* z kodu loop2? Szablon żadnych nie proponuje; produkt pisze własne albo `none`.
  - Answer: tak — dwa jednozdaniowe opisy z kodu loop2, w brzmieniu punktu 1 *To do*.
  - Not chosen:
    - `none` — miarą zostają same zdania reguły.
  - Source: doradca dnia w imieniu Mariusza, 2026-12-17: „3 a”.

## Context

- Zadanie wynika z audytu jakości kodu loop2 z 2026-12-13 na commicie `dd0cc826` (pięciu recenzentów, weryfikatorzy i krytyka, w notatkach autora); przykłady poniżej przenoszą stamtąd to, czego cykl potrzebuje.
- Jak przyciąć komentarz nad `startRun` w `game.ts` (9 linii, jedno zdanie, siedem numerów decyzji): „Starts a fresh run for `characterId`; takes equipment out of the chest and records, at start time, whether completion will pay (D-214).” — cel w jednym zdaniu i nieoczywiste „dlaczego”, a opis gałęzi zostaje w kodzie i testach. Tak samo zbudowane są komentarze nad `nowAndNext`, `teamAfterDeath` i `advanceMinutes` w `game.ts` oraz nad `landUse` w `run.ts`.
- Komentarz `SAVED_GAME_VERSION` w `saved-game.ts`: pierwsze osiem linii — kiedy podnieść numer — zostaje; opis tego, co dodały wersje 13–22, odchodzi, bo trzymają go git i dziennik decyzji.
- Komentarze funkcji sprawdzających w `saved-game.ts` (np. nad sprawdzeniem zużycia broni liczonej w egzemplarzach, około linii 849): jedno krótkie zdanie o tym, co funkcja zwraca, i powód nieoczywistego sprawdzenia, np. „Count must be below `blowLimit`: the blow that reaches it breaks the weapon and resets the count.”
- Nagłówki plików widoku (`game-view.ts`, `maps-screen.tsx`): kilka linii o tym, za co ten moduł odpowiada, a za co nie; zachowanie innych modułów stoi w tamtych modułach albo w dzienniku decyzji.
- Komentarze, które recenzent widoku nazwał wzorowymi i które zostają: w `maps-screen.tsx` przycisk rysowany przed blokującą symulacją („The button is drawn waiting before the simulation runs”) i kolejność wobec `flushSync` („After the start: the page's store redraws other screens with `flushSync`”).
- Bramka rozmiaru (D-425) nie liczy linii komentarzy (`tests/quality/eslint-size-rules.mjs`, `skipComments: true`), więc przycięcie nie zmienia jej liczb.
- Linie `decision:` w testach cytują zdania decyzji, nie komentarze kodu; zmiana D-82 rusza je tylko tam, gdzie `python -B .the-way/elements/common/foundation_check.py` wskaże zdanie, którego już nie ma.
- `src/browser/view/run-screen.tsx` przycina zadanie 4 projektu 4 (ekran wyprawy), które przebudowuje ten plik.
- Zadanie „podział `game.ts` i `run.ts`” zmienia te same dwa pliki; to z dwóch zadań, które scali się jako drugie, rozwiązuje konflikt w tych plikach.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-28 — „Loop2 adopts the coding-guideline templates of its pinned the-way, while deferring separate exemplars for building, deployment, entry points, HTML and CSS; […]” — reguła `### Comments` wchodzi pod tę decyzję jako przyjęty szablon (pole *Decision* reguły).
- D-82 — „The expectation of a test comes from the loop2 foundation — its decisions, invariants and glossary — from a relation the code under test does not compute, or from a crash counted as a failure; a human's judgement is a source once a decision of the foundation holds it. What a test needs of the requirement it checks stands in the foundation, so no comment is required to name the source of a value, a test comment names as the source of an expectation no document outside the foundation — a task document and a copy of one kept in the record of a task cycle included — and a comment that carries nothing the code needs is not written.” — zmiana (pytanie Q2): D-82 traci trzy miejsca o komentarzach, wymienione w punkcie 2 *To do*, i zostaje decyzją o źródłach oczekiwań testów; reguła o komentarzach całego kodu stoi odtąd tylko w `guidelines/coding.md`.
- D-362 — „No file git tracks names a note the author keeps outside the repository or the folder it lies in […]; what a reader needs of such a source stands in the foundation or in the file itself.” — przycięty komentarz dalej nie odsyła do notatek ani dokumentów zadań, jak „task 6” w `maps-screen.tsx`.
- D-425 — progi rozmiaru funkcji i pliku; zadanie ich nie zmienia, a przycięcie komentarzy nie zmienia liczb bramki.
- Decyzje wzorców z punktu 3 *To do* — D-34, D-35, D-36, D-37, D-113, D-114, D-115, D-116, D-117, D-162, D-213, D-437 — każda wyznacza plik wzorca swojego rodzaju; zadanie zmienia komentarze tych plików, nie to, który plik jest wzorcem.

## Settlements to record

Candidates: 5 shown, 3 accepted — 2026-12-17

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | D-82 zostaje przy źródłach oczekiwań testów i nie mówi już o komentarzach; reguła o komentarzach całego kodu stoi tylko w `guidelines/coding.md`. | sentence of D-82 | pytanie Q2 (wybór Mariusza, drogi niewybrane pod pytaniem) | usunęłoby z D-82 tylko końcówkę zdania wiążącego, zostawiając *Verification* i *Rationale*, które każą przenosić informację z komentarza do fundamentu |
| 2 | Loop2 przyjmuje regułę o komentarzach szablonu the-way w ramach D-28, z własnym zdaniem: wymaganie gry, które kod wykonuje, stoi w fundamencie, a komentarz najwyżej podaje jego numer obok powodu. | guidelines: coding | pytania Q0 i Q2 (wybór Mariusza) | napisałoby samo brzmienie szablonu, więc wymaganie gry mogłoby żyć wyłącznie w komentarzu kodu poza testami |
| 3 | Reguła o komentarzach ma przykłady *Good* i *Bad* z kodu loop2, jednym zdaniem każdy. | guidelines: coding | pytanie Q3 (wybór Mariusza) | wpisałoby `none` w *Good* i *Bad*, jak proponuje szablon |

## Out of scope

- Komentarze pozostałych plików kodu: reguła obowiązuje je od scalenia, a przegląd każdej zmiany porównuje z nią komentarze, które zmiana wnosi.
- Przenoszenie kodu między plikami i każda zmiana kodu poza komentarzami.
