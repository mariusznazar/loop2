---
title: "loop2: trzy błędy ekranów z przejścia gry — „Wejdź — wybierz postać” bez widocznego skutku, migająca linia przy przeciąganiu reguły, brak kopii programu na ekranie Programy"
status: draft
created: 2026-12-08T21:19
updated: 2026-12-08
tags: [zadanie]
related: the project's note in the author's backlog
---

# loop2: trzy błędy ekranów z przejścia gry — „Wejdź — wybierz postać” bez widocznego skutku, migająca linia przy przeciąganiu reguły, brak kopii programu na ekranie Programy

Status: ready for cycle
Project relation: independent
Defect introduced by: https://github.com/mariusznazar/loop2/pull/56

## Description

### Need

- Gracz na szerokim ekranie klika na karcie mapy „Wejdź — wybierz postać” i nie widzi żadnego skutku (zgłoszenie Mariusza z przejścia gry).
- Gracz przeciągający myszą regułę albo grupę reguł w edytorze programu widzi linię „tu wyląduje”, która miga między dwoma miejscami, więc nie wie, gdzie upuści (zgłoszenie Mariusza z przejścia gry).
- Gracz, który chce wypróbować wariant programu bez psucia oryginału, nie ma na ekranie Programy sposobu, żeby zrobić kopię programu (zgłoszenie Mariusza z przejścia gry).

### To do

1. Przycisk „Wejdź — wybierz postać” znika z nagłówka karty mapy i stoi w pasku przypiętym do dołu ekranu, tylko wtedy, gdy nagłówek „Kto idzie” jest w całości poza widocznym obszarem okna, w każdym oknie — telefon pionowo i poziomo, tablet, niskie okno komputera. Gdy nagłówek widać, choćby częściowo, przycisku nie ma. Kliknięcie albo dotknięcie przewija do nagłówka „Kto idzie” i przenosi na niego fokus, jak dziś. Pojawienie się i zniknięcie paska nie przesuwa treści ekranu.
2. Linia upuszczenia przy przeciąganiu reguły albo grupy reguł uchwytem stoi na jednym miejscu, dopóki kursor stoi w miejscu albo przesuwa się w obrębie jednej połowy wiersza czy grupy; przeskakuje na inne miejsce dopiero wtedy, gdy kursor przejdzie na inną połowę wiersza albo na inny wiersz, a upuszczenie kładzie regułę albo grupę tam, gdzie linia stała. Upuszczenie reguły na nagłówek grupy, na pustą resztę grupy i na grupę zwiniętą kładzie ją dalej na końcu tej grupy (D-295).
3. Na ekranie Programy staje przycisk „Kopiuj”, w kolejności „Nowy program”, „Kopiuj”, „Zmień nazwę”, „Usuń”, który dopisuje na koniec listy nowy program z zapisaną treścią wybranego programu i otwiera go, tak jak „Nowy program” otwiera nowy program. Kopia dostaje nazwę wybranego programu ze spacją i „(n)” dla najmniejszego n od 2, przy którym nazwa jest wolna, według reguły, którą gra już nadaje programom wciągniętym z poprzedniego zapisu. Kopia startuje z licznikiem zmian treści 0, jak każdy nowy program (D-442). Słowo „kopia” nie pojawia się w żadnym napisie gry poza samym przyciskiem „Kopiuj” — ani w nazwie programu, ani w linii wyniku.
4. Z decyzji D-363, D-311, D-368 i D-369 odpada zasada, że ekrany i rozwiązania starej gry są minimum, od którego odchodzi się tylko na lepsze; to, co każda z nich wzięła ze starej gry, zostaje (zdania do usunięcia stoją pod *Decisions in play*).
5. Dwa błędy, które konsola przeglądarki pokazuje przy otwarciu strony gry, zanim gracz cokolwiek zrobi, są zbadane; błąd gry jest naprawiony, a błąd spoza gry (np. rozszerzenie przeglądarki) opisany w prośbie o scalenie. Źródło: https://github.com/mariusznazar/loop2/pull/202, punkt 4 „For you to decide” — zauważone przy próbie gry, niezbadane, niezwiązane z tamtą zmianą.

### Acceptance criteria

- Linia upuszczenia nie miga przy kursorze stojącym na granicy dwóch wierszy reguł, na granicy wiersza i końca grupy ani na granicy dwóch grup, przy przeciąganiu reguły i przy przeciąganiu grupy.
- Program powstały przez „Kopiuj” jest od oryginału niezależny: zmiana, zmiana nazwy albo usunięcie jednego nie zmienia drugiego.

### Questions to settle

- Co ma się stać z przyciskiem „Wejdź — wybierz postać” na karcie mapy?
  - Answer: przycisk jest widoczny tylko wtedy, gdy nagłówka „Kto idzie” nie widać na ekranie, w każdym oknie (telefon pionowo i poziomo, tablet, niskie okno komputera), i wtedy przewija do niego; gdy listę widać, przycisku nie ma, więc nigdy nie jest martwy. Stoi w pasku przypiętym do dołu ekranu, żeby jego pojawianie się nie przesuwało treści. Mechanizm wykrywania widoczności i jej podstawienie w testach wybiera cykl. Zasada „ekrany starej gry są minimum, od którego odchodzi się tylko na lepsze” nie obowiązuje, więc nowe brzmienie D-327 się na nią nie powołuje, a pozostałe decyzje, które ją podają jako powód, tracą to zdanie (punkt 4 „To do”).
  - Not chosen:
    - usunąć przycisk w obu układach — na telefonie, gdzie karta zajmuje kilka ekranów, gracz traci skok jednym dotknięciem do postaci; doradca wybrał ten wariant dwukrotnie, Mariusz rozstrzygnął na rzecz przycisku widocznego tylko przy niewidocznej liście
    - zostawić przycisk tylko w układzie telefonu — przycisk różny w dwóch układach, zmiana D-327 i testy obu układów, a na komputerze z niskim oknem, gdzie karta bywa wyższa niż ekran i przycisk przewija, zniknąłby tam, gdzie pomaga
    - zostawić przycisk zawsze i dać mu widoczny skutek, np. przewinięcie „Kto idzie” na górę obszaru i krótkie podświetlenie — nowe zachowanie do utrzymania i testów, a na szerokim ekranie przycisk prowadzi do listy, którą gracz i tak widzi
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „1 a […] Pyt. 1: usunąć przycisk w obu układach, zgodnie z jego „chyba do wywalenia”.”; po pytaniu sprawdzającym o zasadę z uzasadnienia D-327 doradca odpowiedział najpierw: „ani a, ani b — trzecia droga, która zdejmuje wybór między układami. […] Wymaganie do dokumentu: przycisk „Wejdź — wybierz postać” jest widoczny tylko wtedy, gdy nagłówka „Kto idzie” nie widać na ekranie, w każdym układzie (telefon, niskie okno komputera), i wtedy przewija do niego. Gdy listę widać, przycisku nie ma, więc nigdy nie jest martwy. Sposób wykrywania widoczności i miejsce przycisku (np. pasek przypięty do dołu jak w starej grze) wybiera cykl. Pojawianie się przycisku nie może przesuwać treści pod kursorem. Do D-327 wpisz to jako nowe brzmienie (powód: uwaga 1 Mariusza z 6.12 i zasada „nie gorzej niż stara gra”).”; a potem, po słowach Mariusza „ta zasada to już chyba nieaktualna, bo już przekroczyliśmy ten punkt, kiedy było gorzej cokolwiek”: „Zasada „nie gorzej niż stara gra” nie obowiązuje, więc moje poprzednie wymaganie (przycisk widoczny tylko przy niewidocznej liście) odwołuję. Wracamy do odpowiedzi a: usunąć przycisk „Wejdź — wybierz postać” w obu układach. W nowym brzmieniu D-327 nie powołuj się na tę zasadę i nie zostawiaj jej w uzasadnieniu. Sprawdź też (git grep), w ilu innych miejscach fundamentu loop2 stoi ta zasada jako obowiązująca. Jeśli w kilku, dopisz ich usunięcie jako punkt To do tego zadania.”; na koniec decyzja Mariusza z 2026-12-08 przekazana przez doradcę: „decyzja Mariusza (22:4x) w punkcie 1: „c”. Przycisk „Wejdź — wybierz postać” jest widoczny tylko wtedy, gdy nagłówka „Kto idzie” nie widać na ekranie, w każdym układzie (telefon pionowo i poziomo, tablet, niskie okno komputera), i wtedy przewija do niego. Gdy listę widać, przycisku nie ma, więc nigdy nie jest martwy. Stoi w pasku przypiętym do dołu ekranu, żeby jego pojawianie się nie przesuwało treści. Mechanizm wykrywania widoczności (np. IntersectionObserver) i podstawienie widoczności w testach wybiera cykl. D-327 dostaje nowe brzmienie bez zasady „stara gra jako minimum”. Powód: uwaga 1 Mariusza z 6.12 i jego decyzja c z 8.12.”
- Czy na ekranie Programy ma stanąć czynność, która robi kopię wybranego programu — a jeśli tak, jak kopia się nazywa i gdzie staje na liście?
  - Answer: tak — przycisk „Kopiuj”; kopia dostaje nazwę „{nazwa} (n)” według istniejącej reguły nazw programów wciąganych z poprzedniego zapisu i staje na końcu listy. D-167 się zmienia, a jej nowe uzasadnienie mówi, że zmiana idzie za uwagą 3 Mariusza z przejścia gry 6.12.2026. Słowo „kopia” nie wchodzi jako pojęcie gry poza samym przyciskiem.
  - Not chosen:
    - zostawić jak jest — wariant programu nadal powstaje tylko z przejścia albo przez ręczne przepisanie reguł; nie spełnia potrzeby ze zgłoszenia
    - nazwa „{nazwa} — kopia” — nowa reguła nazw, a druga kopia i tak potrzebuje numeru
    - kopia tuż pod oryginałem — nowe miejsce wstawiania, którego lista dziś nie ma
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „2 a a1 x […] Pyt. 2: dodać „Kopiuj”. D-167 odwracamy, bo Mariusz sam zgłosił brak kopii na ekranie Programy w przejściu gry 6.12. To nowy fakt wobec dawnego odrzucenia, więc zapisz w Rationale nowej treści D-167, że zmiana idzie za jego uwagą 3 z 6.12. Nazwa „{nazwa} (2)” według istniejącej reguły, kopia na końcu listy. […] nie wprowadzaj słowa „kopia” jako pojęcia gry poza samym przyciskiem.”
- W jakiej kolejności stoją przyciski pod listą programów po dodaniu „Kopiuj”?
  - Answer: „Nowy program”, „Kopiuj”, „Zmień nazwę”, „Usuń” — obie czynności, które dodają program, stoją razem, a „Usuń” zostaje na końcu.
  - Not chosen:
    - „Nowy program”, „Zmień nazwę”, „Kopiuj”, „Usuń” — razem stoją czynności, które działają na wybrany program; koszt ten sam, jedna linia testu
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „1 a, 2 a.” (odpowiedź na pytanie z wariantami a i b)
- Od jakiego licznika zmian treści startuje kopia?
  - Answer: od 0, jak każdy nowy program; D-442 dostaje „Kopiuj” na swojej liście.
  - Not chosen:
    - kopia bierze licznik oryginału — nowa reguła, a licznik służy grze do rozpoznania, czy zapamiętana ocena programu na 12 ziarnach nadal pasuje do jego treści
  - Source: doradca dnia w imieniu Mariusza, 2026-12-08: „1 a, 2 a.” (odpowiedź na pytanie z wariantami a i b)

## Context

- Źródło: uwagi Mariusza z przejścia gry 6.12.2026, uwagi 1–3. Uwaga 1: „Po wybraniu mapy w prawym górnym rogu pod przyciskiem konto jest przycisk wejdź - wybierz postać i ten przycisk zupełnie nic nie robi. To jest chyba do wywalenia.” Uwaga 2: „Mam problem z drag and dropem w programie - strasznie miga na granicy między dwoma opcjami i nie widać przez to dobrze w którym miejscu wyląduje reguła/grupa.” Uwaga 3: „Nie ma możliwości zrobienia kopii programu z ekranu programów.”
- Przycisk „Wejdź — wybierz postać”: stała `CHOOSE_TEXT` w `src/browser/view/map-card.tsx`; jego kliknięcie robi tylko `onChoose={() => whoHeading.current?.focus()}` w `src/browser/view/maps-screen.tsx` (około linii 629), czyli przenosi fokus na nagłówek „Kto idzie”, który stoi poza kolejnością klawiatury. Przeglądarka przewija do nagłówka tylko wtedy, gdy nie jest widoczny; na szerokim ekranie zwykle jest, więc nic się nie rusza (odczyt kodu, nie uruchomienie).
- „Częściowo widoczny” w punkcie 1 „To do” to odczyt odpowiedzi „gdy nagłówka „Kto idzie” nie widać na ekranie”: przycisk przy nagłówku widocznym w części nie byłby martwy, ale nagłówek już widać, więc go nie ma.
- Pasek przypięty do dołu ekranu to nowy element wyglądu ekranu Mapy: jego wygląd idzie za styleguide (reguły „The screen Mapy”, „Everything is done by touch, and every control holds the touch target”, „Every value with its source”), a wartość, której plik tokenów nie ma, wchodzi tylko ze źródłem ustalonym z człowiekiem.
- Test `tests/view/hints-maps-screen.test.mjs` „with hint 1 over the heading Kto idzie, „Wejdź — wybierz postać” still gives that heading the focus” klika przycisk bez geometrii okna; przy nowym zachowaniu przycisk stoi tylko przy nagłówku poza oknem, więc test się zmienia. Tekst podpowiedzi 1 dotyczy programów, nie przycisku (`src/browser/sim/data/hints.ts`).
- Zasadę „stara gra jako minimum” podają jako powód, poza D-327, cztery decyzje: D-363, D-311, D-368 i D-369 (`git grep` po `foundations/`, `guidelines/`, `AGENTS.md` i `.claude/` na commicie `f38cb91e`, po angielskich i polskich sformułowaniach zasady); w wytycznych i plikach instrukcji jej nie ma.
- Przycisk trzymają testy `tests/view/maps-screen.test.mjs` (test „„Wejdź — wybierz postać” at the top of the card moves the focus to the heading of „Kto idzie”…”, z linią `decision: D-327`) i `tests/view/hints-maps-screen.test.mjs` (test „with hint 1 over the heading Kto idzie, „Wejdź — wybierz postać” still gives that heading the focus”), a opisują go styleguide w regule „The screen Mapy” (zdanie „po prawej stronie nagłówka zwykły wspólny przycisk „Wejdź — wybierz postać”” i punkt „Sekcja „Kto idzie” pod kartą”, którego nagłówek „bierze fokus od „Wejdź — wybierz postać””), komentarz na górze `src/browser/maps-screen.css` i komentarz nad nagłówkiem „Kto idzie” w `src/browser/view/maps-screen.tsx`.
- Linia upuszczenia to element w przepływie listy z napisem „tu wyląduje” (`<li className="drop-line">` w `src/browser/view/rule-list.tsx`, w komponencie `GroupSection` i w `DropLine`; reguła `.drop-line` w `src/browser/program-panel.css` nie wyjmuje go z przepływu), więc rozpycha wiersze pod sobą. Miejsce upuszczenia liczy `landingAt` w `src/browser/view/rule-drag.ts` z połowy elementu pod kursorem (`inLowerHalf`), a linia ma `pointer-events: none`, więc kursor nad nią trafia w sekcję grupy, która wskazuje koniec grupy.
- Domysł przyczyny migania, z odczytu kodu, nie z uruchomienia: linia wstawiona przed wierszem przesuwa go w dół, kursor ląduje nad linią albo nad innym wierszem, wynik `landingAt` się zmienia, linia przeskakuje i wiersz wraca na miejsce. Cykl potwierdza albo obala ten domysł w przeglądarce.
- Linię upuszczenia z napisem „tu wyląduje” wprowadził commit `2bf7d427` („add the rule list in React with its drop line, folding and arrows across groups”), scalony w https://github.com/mariusznazar/loop2/pull/56.
- Wygląd linii upuszczenia — napis „tu wyląduje” w `text-strong` i linia w kolorze napisu — trzyma styleguide w regule „Program editor”, w punkcie, który zaczyna się od „Linia upuszczenia”.
- Kopię programu da się dziś zrobić tylko w przejściu: „Zapisz jako nowy program” zapisuje kopię przejścia jako nowy program (`saveCopyAsNewProgram` w `src/browser/sim/programs.ts`). Lista na ekranie Programy ma „Nowy program”, „Zmień nazwę” i „Usuń” (`src/browser/view/program-list.tsx`, blok `program-actions`); „Nowy program” dopisuje program na koniec listy (`createProgram` w `src/browser/sim/programs.ts`) i otwiera jego adres (`onCreate` w `src/browser/view/programs-entry.ts`).
- Regułę „{nazwa} (n)” gra stosuje dziś do programów wciąganych z poprzedniego zapisu (`freeName` w `src/browser/sim/programs.ts`, D-169). Kopia programu „Las (2)” dostanie według niej nazwę „Las (2) (2)”.
- Każdy nowy program, kopia też, dostaje kolejny numer programu z gry (D-165).
- Pokrewne zadanie w kolejce: „program w przejściu bez słowa „kopia”” (`the note of that task in the author's backlog`) zmienia słowo „kopia” na ekranie przejścia i dotyka D-166 do D-174, w tym D-167, którą zmienia też to zadanie. Które scali się drugie, to zgra swoją zmianę D-167 z tym, co zastanie.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- **D-327 — What does the card of a map hold?** (`foundations/decisions.md`, sekcja „Browser view: screens, navigation and their code”). Dziś: „At the right of the heading stands „Wejdź — wybierz postać”, whose click takes the player to the section „Kto idzie”, where each character has its own „Wejdź” (D-329). It departs from the card of the predecessor game, beyond its words and the roles of its parts, in five things only in both layouts and in one more in the phone layout: […] and „Wejdź — wybierz postać” takes the player to „Kto idzie” in place of opening a character picker; and in the phone layout the tag of the state and „odsłania ją {mapa}” stay in the heading at the top of the card, beside the name or, where they do not fit, on the line under it, and „Wejdź — wybierz postać” stays at the top, where the predecessor's card on a phone puts the tag and the opener in a bar above the card, beside a link back to the list of maps, and its button in a bar pinned at the bottom of the screen.” Uzasadnienie dziś: „its button at the top says at once where the way into the map is” i „The button leads to „Kto idzie” since each character stands there with its program, what enters and its own „Wejdź”, which a picker of a character would repeat.”
  - Zmiana, którą robi to zadanie: nowe brzmienie zdań o przycisku — „Wejdź — wybierz postać” nie stoi w nagłówku karty; stoi w pasku przypiętym do dołu ekranu tylko wtedy, gdy nagłówka „Kto idzie” nie widać, w każdym oknie, przewija do niego i przenosi na niego fokus, a pasek nie przesuwa treści. Lista odstępstw od karty starej gry, *Verification* i część „complies” idą za tym brzmieniem; nowe uzasadnienie podaje uwagę 1 Mariusza z przejścia gry 6.12.2026 (przycisk, który nic nie robi) i jego decyzję z 8.12.2026. Z uzasadnienia i z *Rejected* odpadają zdania, które podają starą grę jako minimum: „because the screens and solutions of the predecessor game are the minimum that the screens of this game take and they are departed from only where the result is better, never worse”, „so the card takes them, the predecessor's card being the floor and not the ceiling” i „though the predecessor's card is the floor of this one”.
- **D-363 — Where does the player read what an action costs?**, **D-311 — How is the screen of a map run laid out?**, **D-368 — What does the end-of-run window say, and how does it open and close?** i **D-369 — What does a manual map run keep of itself for the end-of-run window, and how does a load read it?** Każda podaje w uzasadnieniu starą grę jako minimum: D-363 „while the game departs from the old loop's solutions only where the result is better, never worse”; D-311 „The layout takes the division of the screen and the solutions of loop and departs from them only where the result is better, never worse.”; D-368 „The sections, their rows and the buttons come from the end of the old Loop, the starting point and the minimum of the views, which the new game leaves only where the result is better, never worse”; D-369 „The sections of the window and their rows come from the end of the old Loop, the starting point and the minimum of the views, which the new game leaves only where the result is better, never worse.”
  - Zmiana, którą robi to zadanie: z każdej z nich odpada zasada „tylko na lepsze, nigdy na gorsze”; to, co dana decyzja wzięła ze starej gry, zostaje, a uzasadnienie mówi, że stara gra była dla tej decyzji wzorem, bez zasady, która by z tego robiła minimum na przyszłość.
- **D-167 — What can the player do with the list of programs?** Dziś: „The list of programs offers „Nowy program”, „Zmień nazwę” and „Usuń” and, to an account with the previous-save privilege while its previous save exists, „Wciągnij programy z poprzedniego zapisu” (D-401), and a new program holds one empty rule group named „Program”, whose condition is „Zawsze”. A program left alone on the list stays there, „Usuń” leaving it in place. The game has no action that duplicates a program.” W *Verification*: „violates: a button or an act of the game that copies a program into a new one on the list”. W *Rejected*: „a duplicate of a program — a variant comes through the copy saved as a new program.”
  - Zmiana, którą robi to zadanie: lista oferuje też „Kopiuj”, które dopisuje na koniec listy nowy program z zapisaną treścią wybranego programu, z nazwą według D-169, i otwiera go; odpada zdanie „The game has no action that duplicates a program.”, linia „violates” o przycisku kopiującym i odrzucenie duplikatu. Nowe uzasadnienie mówi, że zmiana idzie za uwagą 3 Mariusza z przejścia gry 6.12.2026 („Nie ma możliwości zrobienia kopii programu z ekranu programów.”), nowym faktem wobec dawnego odrzucenia.
- **D-169 — How is a program named?** Dziś: „a program that the pull of D-401 appends keeps its name where the list holds no program of that name, and otherwise takes the name, a space and „(n)” for the smallest n from 2 that makes the name free, counting the programs the same pull appended before it.”
  - Zmiana, którą robi to zadanie: program dopisany przez „Kopiuj” bierze nazwę wybranego programu, spację i „(n)” dla najmniejszego n od 2, przy którym nazwa jest wolna.
- **D-288 — How does the player write a program rule?** Bez zmiany; to zadanie ją spełnia: „Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line and by „↑” and „↓”, one place at a time as the arrows of a rule do, in every layout; the drag by a handle is for the mouse of a computer.” W *Verification*: „by a handle, with the line „tu wyląduje” where they land and no line over their own place, over the window or after the drag ends; rule groups moved by a handle with such a line”.
- **D-442 — How does the game state count the changes of a program's content?** Dziś: „0 when the program is made — the first program of a new game, a program created, a copy saved as a new program and a program pulled from a previous save (D-401)”.
  - Zmiana, którą robi to zadanie: lista programów, które startują od 0, obejmuje też program dopisany przez „Kopiuj”, a *Verification* idzie za tym.
- **D-295 — What does a folded rule group show, and where does a rule dropped on it land?** Bez zmiany; to zadanie ją zachowuje: zwinięta grupa przyjmuje upuszczoną regułę tak, że „a program rule dropped on it lands at its end while the group stays folded”.
- **D-165 — How does the game state tell one program from another?** Bez zmiany: „Each program of the player carries a number the game gives it when the program is created, one more than the number the game state gave last”.

## Settlements to record

Candidates: 8 shown, 5 accepted — 2026-12-08

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Przycisk „Wejdź — wybierz postać” jest widoczny tylko wtedy, gdy nagłówka „Kto idzie” nie widać na ekranie, w każdym układzie, stoi w pasku przypiętym do dołu ekranu i przewija do „Kto idzie”; gdy listę widać, przycisku nie ma. | sentence of D-327 | pytanie „Co ma się stać z przyciskiem „Wejdź — wybierz postać” na karcie mapy?” | czy przycisk stoi zawsze, tylko na telefonie, czy wcale, gdzie stoi i co D-327 mówi o odstępstwach od karty starej gry |
| 2 | Lista programów oferuje „Kopiuj”, które dopisuje na koniec listy nowy program z treścią wybranego i go otwiera; zmiana idzie za uwagą 3 Mariusza z przejścia gry 6.12.2026. | sentence of D-167 | pytanie „Czy na ekranie Programy ma stanąć czynność, która robi kopię wybranego programu…” | miejsce kopii na liście, czy edytor przechodzi na kopię, i czy D-167 nadal zakazuje duplikowania |
| 3 | Program dopisany przez „Kopiuj” bierze nazwę wybranego programu ze spacją i „(n)” dla najmniejszego wolnego n od 2. | sentence of D-169 | pytanie „Czy na ekranie Programy ma stanąć czynność, która robi kopię wybranego programu…” | nazwa kopii, np. z dopiskiem „kopia” albo pole nazwy do wpisania |
| 4 | Zasada „ekrany i rozwiązania starej gry są minimum, od którego odchodzi się tylko na lepsze” nie obowiązuje; żadna decyzja nie podaje jej jako powodu. | sentence of D-327 · sentence of D-363 · sentence of D-311 · sentence of D-368 · sentence of D-369 | pytanie „Co ma się stać z przyciskiem „Wejdź — wybierz postać” na karcie mapy?” (słowa Mariusza w *Source*) | czy zostawić zasadę w uzasadnieniach decyzji, które ją podają, i czy następne zmiany ekranów mają się przy niej sprawdzać |
| 5 | Program dopisany przez „Kopiuj” startuje z licznikiem zmian treści 0, jak każdy nowy program. | sentence of D-442 | pytanie „Od jakiego licznika zmian treści startuje kopia?” | czy kopia bierze licznik oryginału, od którego zależy, czy zapamiętana ocena pasuje do treści |

## Out of scope

- Słowo „kopia” na ekranie przejścia i napisy „Kopia w przejściu”, „Niezapisane zmiany w kopii.” oraz „Zapisz jako nowy program” — robi je zadanie „program w przejściu bez słowa „kopia””.
- Wygląd linii upuszczenia — napis „tu wyląduje” i kolor linii zostają, jak trzyma je styleguide.
