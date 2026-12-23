---
title: "loop2: cztery usterki potwierdzone w uruchomionej grze — wysokie okno resetu, „Zamknij” pod podpowiedzią, dwie obwódki klawiatury"
status: draft
created: 2026-12-23
updated: 2026-12-23
tags: [zadanie]
related: "(the project note in the author's backlog)"
---

## Po co to

- **Jak jest dziś:** okno „Zacznij od nowa” jest wyższe niż ekran, więc do przycisków trzeba przewinąć, a „Zamknij” komunikatu nie działa, gdy otwarta jest podpowiedź samouczka. Dwie obwódki klawiatury są widoczne źle albo niepotrzebnie.
- **Kto to odczuwa:** gracz przy każdym resecie; nowy gracz przy komunikacie; osoba, która używa klawiatury.
- **Co jeśli nic:** nic nie ginie, zostaje niewygoda.

# loop2: cztery usterki potwierdzone w uruchomionej grze

Status: ready for cycle
Project relation: independent
Defect introduced by: https://github.com/mariusznazar/loop2/pull/219

## Description

### Need

- Okno „Zacznij od nowa” jest wyższe niż ekran, więc gracz musi przewinąć stronę do przycisków.
- Komunikatu o uszkodzonym zapisie nie da się zamknąć, gdy stoi podpowiedź samouczka, a sam komunikat jest przyciemniony.
- Gracz z klawiaturą nie widzi lewego boku obwódki na przycisku tempa, który stoi obok wybranego.
- Właściciel gry po „Spróbuj ponownie” naciśniętym klawiaturą dostaje jasną obwódkę wokół całego ekranu.

### To do

1. Okno „Zacznij od nowa” nie jest wyższe niż ekran, na komputerze i na telefonie. Po otwarciu stoi w całości na widoku, bez przewijania strony przez gracza. Tytuł, czerwone zdania o skutkach i przyciski „Zacznij od nowa” i „Wróć” stoją w miejscu, a pola wyboru z objaśnieniami i szare zdanie pod nimi przewijają się między nimi. Gdyby na telefonie 360 × 740 obok zdań i przycisków nie mieściło się choć jedno całe pole z objaśnieniem, także przy „Wszystko”, czerwone zdania przewijają się razem z polami, a w miejscu stoją tylko tytuł i przyciski (Q1). Układ telefonu jest jeden: cykl mierzy najgorszy przypadek przy 360 × 740 i wybiera go raz (Q5). Słowa okna się nie zmieniają.
2. Gdy stoi podpowiedź samouczka, krok albo okno, zdanie o stracie nad ekranem gry stoi jasne, a jego „Zamknij” działa myszą, dotykiem i klawiaturą (Q2). Zdanie o stracie to każde z trzech zdań D-286, które mają „Zamknij”: o przeniesionej grze, o odrzuconym zapisie i o stratach po częściowym resecie. „Zamknij” zamyka tylko to zdanie, a podpowiedź zostaje; jej ramka dostaje fokus, a przy kroku późniejszej chwili, który fokusu nie bierze, dostaje go ekran, jak dziś. Ramka kroku i okno samouczka nie leżą na tym zdaniu, tak jak dziś nie leżą na wierszu ostrzeżeń pod paskiem menu; okno samouczka staje pod zdaniem, a gdy brakuje mu miejsca, przewija się w środku. Reszta strony jest dalej przyciemniona, także zdanie bez przycisku, takie jak „Adres e-mail potwierdzony.”. Przy krokach pierwszej wizyty i pierwszej wyprawy oraz przy oknie samouczka jest też poza zasięgiem, więc Tab i Shift+Tab prowadzą tylko między przyciskami podpowiedzi a „Zamknij”; przy kroku późniejszej chwili zostaje w zasięgu, jak dziś.
3. Obwódka klawiatury na przycisku przełącznika złączonych przycisków ma pod sobą ciemny pasek w roli `page`, po 2 px z każdej strony jej linii, więc odcina się od wybranego przycisku z każdej strony (Q3). Dotyczy wspólnej kontrolki, czyli tempa i łącznika listy warunku. Sama obwódka się nie zmienia.
4. Po „Spróbuj ponownie” w panelu właściciela ekran dostaje fokus bez obwódki, także gdy przycisk naciśnięto klawiaturą (Q4). Następny Tab prowadzi do pierwszego przycisku, który da się nacisnąć.
5. D-482, D-529 i D-536 dostają zmiany z *Decisions in play*, także w polu *Verification*. `guidelines/styleguide-browser-view.md` dostaje:
   - „The screen Programy”, punkt o oknie „Zacznij od nowa”: co stoi w miejscu, a co się przewija;
   - „Hints of the tutorial”, punkt „Ramka kroku i okno nie leżą na pasku menu”: także na zdaniu o stracie;
   - punkt „Przełącznik złączonych przycisków”: pasek pod obwódką;
   - „Focus does not fall to the page” i „Visible focus”: wyjątek dla „Spróbuj ponownie” w panelu właściciela.
6. Testy: części okna „Zacznij od nowa”, które stoją w miejscu i które się przewijają; „Zamknij” zdania o stracie przy kroku i przy oknie samouczka, myszą i klawiaturą, z resztą strony poza zasięgiem; ramka podpowiedzi poza zdaniem o stracie; pasek pod obwódką przełącznika; fokus po „Spróbuj ponownie” bez obwódki.

### Acceptance criteria

- W prawdziwej przeglądarce, przy 1280 × 720 i 360 × 740, oba przyciski okna „Zacznij od nowa” widać od razu po otwarciu i przy każdym zestawie zaznaczonych pól.
- Przy długim zdaniu o stracie na telefonie gracz nadal może dojść do „Zamknij” i do przycisków podpowiedzi.
- Cykl wchodzi klawiaturą na dwa inne ekrany gry i zapisuje w opisie prośby o scalenie, czy pojawia się obwódka wokół całego ekranu. Niczego przy tym nie poprawia.
- Cykl ogląda w uruchomionej grze zachowania z prośby o scalenie #235, pozycja 1, i podaje w opisie swojej prośby wynik każdego z nich, także tego, którego nie udało się zobaczyć. Usterkę opisuje, nie poprawia jej. Te zachowania to:
  - „Zakłada włócznię” w wierszu „Teraz” i w kronice;
  - „Włócznia pękła” w kronice po pęknięciu;
  - „Bierze włócznię z plecaka do ręki”;
  - po przejściu pętli rzeczy zdjęte wchodzą do skrzynki przed łupem;
  - „Zdejmij” w pętli przy pełnej skrzynce odmawia słowami „skrzynka pełna”;
  - zdanie limitu logowania „Za dużo prób. Spróbuj ponownie za kilka minut.”;
  - menu „Konto” nad ekranami Siedziba i Mapy, z każdą pozycją do kliknięcia.
- Opis prośby o scalenie pokazuje zrzuty okna „Zacznij od nowa”, komunikatu przy podpowiedzi i obwódki na tempie, przed zmianą i po niej.

### Questions to settle

- Q1. Jak okno „Zacznij od nowa” ma zmieścić się na ekranie?
  - Answer: a — tytuł, zdania o skutkach i przyciski zawsze na widoku, przewijają się pola. Warunek: „na telefonie 360 × 740 obok zdań o stracie i przycisków ma zostać widoczne przynajmniej jedno całe pole wyboru z objaśnieniem, także przy „Wszystko”. Gdyby zdania o stracie zajmowały za dużo miejsca, przewijają się razem z polami, a na stałe zostają tylko tytuł i przyciski”. Słaba strona: część pól nadal trzeba przewinąć, ale wewnątrz okna.
  - Not chosen:
    - b) objaśnienie tylko przy zaznaczonym polu — po „Wszystko” okno znów za wysokie, a skutku nie widać przed zaznaczeniem.
    - c) szerokie okno na środku ekranu — na telefonie i tak trzeba przewijać w środku; najwięcej pracy i nowy wygląd okna.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „1 a, 2 a, 3 a, 4 a”
- Q2. Co dzieje się z komunikatem o stracie, gdy stoi podpowiedź samouczka?
  - Answer: a — zostaje jasny, „Zamknij” działa, a ramka podpowiedzi go nie zasłania; zmienia D-529 i D-536. Słaba strona: obok podpowiedzi świeci drugie miejsce i odciąga uwagę.
  - Not chosen:
    - b) podpowiedź czeka, aż gracz zamknie komunikat; zmienia D-526 — kto komunikatu nie zamknie, nie zobaczy samouczka.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „1 a, 2 a, 3 a, 4 a”
- Q3. Jak obwódka klawiatury odcina się od wybranego przycisku tempa?
  - Answer: a — ciemny pasek w kolorze tła pod obwódką, widoczny po obu jej stronach, w każdym takim przełączniku. Słaba strona: pasek zakrywa kilka pikseli sąsiedniego przycisku.
  - Not chosen:
    - b) obwódka wewnątrz przycisku; zmienia D-47 — inna obwódka niż w reszcie gry, a na wybranym przycisku jasna linia na jasnym tle.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „1 a, 2 a, 3 a, 4 a”
- Q4. Gdzie znika obwódka wokół całego ekranu?
  - Answer: a — tylko po „Spróbuj ponownie” w panelu właściciela; reguła przewodnika dostaje wyjątek. Słaba strona: przy wejściu klawiaturą na ekran obwódka zostaje.
  - Not chosen:
    - b) na wszystkich ekranach — zmienia zachowanie całej gry dla klawiatury, a gracz do pierwszego Tab nie widzi, gdzie jest.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „1 a, 2 a, 3 a, 4 a”
- Q5. Czy układ okna „Zacznij od nowa” na telefonie jest jeden, czy zmienia się w trakcie?
  - Answer: a — jeden, wybrany raz w cyklu z pomiaru najgorszego przypadku przy 360 × 740. Słaba strona: na niższym telefonie obok zdań może zostać mniej niż jedno całe pole; tytuł i przyciski i tak widać.
  - Not chosen:
    - b) na bieżąco, według wysokości ekranu i zaznaczonych pól — zdania zmieniają zachowanie w trakcie zaznaczania, a kodu i testów jest więcej.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „Q5 a, przyjmuję cały dokument z siedmioma dopisanymi rzeczami”
- Q6. Czy zadanie ma zmieniać zwijaki, które #235, pozycja 3, podaje jako za małe?
  - Answer: a — nie; ich cel dotyku ma dziś co najmniej 48 × 48. Słaba strona: skrypt pomiaru dalej będzie je zgłaszał.
  - Not chosen:
    - b) jak a, i poprawka skryptu pomiaru, żeby liczył pole dotyku — dodatkowa zmiana w dwóch kopiach skryptu, poza tematem zadania.
    - c) przyciski narysowane na 48 × 48; zmienia D-500 — inny wygląd wszystkich zwijaków w telefonie, a w drzewach i przy „Autorzy grafiki” pole dotyku nie rośnie.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23: „Q6 a, dobrze, że to zmierzyłeś. Skrypt pomiaru dopiszę do zadania o testach po przeglądzie.”

## Context

- Kroki, wysokości i zrzuty: (a task note in the author's backlog), sekcja „Potwierdzone usterki”.
- (a task note in the author's backlog) zmieniało te same arkusze i przewodnik wyglądu; jest scalone: https://github.com/mariusznazar/loop2/pull/235, `31fa7b98`. Cykl rusza z `main`, który je zawiera.
- `Defect introduced by` wymienia tylko prośbę z przełącznikiem tempa (#219), bo D-42 wymagało już wtedy kontrastu 3:1 obwódki z kolorami, których dotyka. Pozostałe trzy punkty to luki: wysokości okna nikt nie określił (#233), D-529 każe trzymać całą stronę poza zasięgiem, a obwódkę po klawiaturze przewiduje reguła przewodnika.
- Okno „Zacznij od nowa”: `src/browser/view/start-anew-window.tsx`, reguły `.start-anew` w `src/browser/programs-screen.css`. Stoi w kolumnie listy programów. Podobny układ ma okno końca wyprawy: `.end-window` w `src/browser/run-screen.css`, z wysokością telefonu liczoną w `svh`, bo pasek adresu przeglądarki zmienia `vh`.
- Zdanie o stracie: `.page-loss` z `src/browser/view/page-sentences.tsx` stoi w `main`, a `src/browser/view/page-places.ts` oznacza cały `main` jako część poza zasięgiem podpowiedzi. Zasięg trzyma `src/browser/view/controls/tutorial-reach.ts`, miejsce ramki `zonesOf` w `src/browser/view/controls/react-tutorial-step.tsx`, a jasny wiersz ostrzeżeń reguła `body:has(> .tutorial-step-hole) header .save-line` w `src/browser/styles.css`.
- Obwódka i wybrany przycisk mają ten sam kolor `#fbf4ea` (`--focus` i `--selected` w `src/browser/tokens.css`). Przełącznik: `.joined-switch > .button.pace:focus-visible` w `src/browser/styles.css`. `outline` może ustawiać tylko wspólna reguła `:focus-visible` (niezmiennik `browser-view-focus-outline`), więc pasek nie może być drugą obwódką.
- „Spróbuj ponownie”: `focusHost` w `src/browser/view/accounts-screen.tsx`. Sama funkcja `focusContainer` z `src/browser/view/screen-registry.ts` nie wystarczy, bo po klawiaturze zostawia obwódkę.
- Testy tych miejsc: `tests/view/start-anew-window.test.mjs`, `tests/view/tutorial-step-reach.test.mjs`, `tests/view/tutorial-step.test.mjs`, `tests/view/shared-controls.test.mjs`, `tests/view/accounts-screen.test.mjs`.
- Zwijaki drzew umiejętności, „Zwiń grupę” i „Autorzy grafiki” z #235, pozycja 3, to fałszywy alarm: `phone-measure.js` mierzy narysowany kwadrat 40 × 40, a dotyk bierze wiersz albo własne pole 48 × 48 (D-396, D-500). Zmierzone 2026-12-23 przy 360 × 740 na stronie próbnej z arkuszami gry, nie w uruchomionej grze.

### Sprawdzenia zlecone do dokumentu

Zlecił je doradca dnia w imieniu Mariusza, 2026-12-23. Różnica, która zmienia *To do*, wraca do człowieka, zanim cykl zmieni kod.

1. Pierwszy krok cyklu, przed zmianą kodu: w uruchomionej grze potwierdzić wnioski o fokusie, które pochodzą tylko z lektury kodu: przy kroku pierwszej wizyty i oknie samouczka Tab i Shift+Tab nie dochodzą dziś do „Zamknij”, a fokus przeniesiony na ekran wraca na ramkę podpowiedzi; przy kroku późniejszej chwili po „Zamknij” fokus dostaje ekran; po „Spróbuj ponownie” z klawiatury obwódkę wokół ekranu rysuje fokus na jego kontenerze.
2. Zrobione 2026-12-23 na `31fa7b98`: cytaty decyzji, punkty przewodnika wyglądu i miejsca w kodzie z *Context* zgadzają się ze scalonym (a task note in the author's backlog); *To do* się nie zmienia.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- **D-529** — „the menu bar at the top of the page lies dimmed and out of the reach of the keyboard and the mouse, as the rest of the page does, and the row of warnings under it stays light”
  - Zmiana: zdanie o stracie (D-286) też stoi jasne, a jego „Zamknij” jest w zasięgu myszy, dotyku i klawiatury.
- **D-536** — „the zones kept clear are the header of the page, with the menu bar and the row of warnings, each zone marked in that header, such as the open menu „Konto”, and each zone the screen gives the step, such as a bar pinned to the bottom of the window”
  - Zmiana: do tych stref dochodzi zdanie o stracie.
- **D-482** — „While a step of a first visit, those of the first map run included, or a window stands, everything under it, the element a step lights up included, is out of the reach of the keyboard and the mouse, save its own buttons.”
  - Zmiana: wyjątkiem jest też „Zamknij” zdania o stracie, według D-529.
- **D-286** — „A sentence that says what the player has lost or has to fix — the notice of a carried game and the sentence of a discarded saved game state (D-96) — stands instead above every screen, through each change of screen, until the player closes it with a button of its own”; „The notice of what a reset of a part of the game lost (D-546) stands the same way.”
  - Bez zmiany.
- **D-402** — „The window says before the confirmation what vanishes, that the present game goes to the place of the previous save, from which it can be restored (D-544), and that a previous save already there is replaced.”
  - Bez zmiany.
- **D-42** — „`control-border`, the frame of a bracket of a condition (D-40), `focus` and `character` have a contrast ratio of at least 3:1 against the colours they touch”
  - Bez zmiany: punkt 3 ją spełnia.
- **D-47** — „One `:focus-visible` rule of the game's stylesheet draws the focus of every control from the role `focus`, and no other style or code of the part browser-view sets `outline` or an `outline-*` property”
  - Bez zmiany.
- **D-396** — „whose smallest window has a page area of 1280 × 720 px; a narrower window, of a phone or of a computer, shows the phone layout, made for a phone held upright with a page area 360 px wide”
  - Bez zmiany.

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-23

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Okno „Zacznij od nowa” mieści się na ekranie: tytuł i przyciski stoją w miejscu, pola się przewijają, a zdania o skutkach stoją w miejscu, póki na telefonie mieści się obok nich całe pole. | guidelines: styleguide | Q1 | czy skrócić objaśnienia albo przenieść okno na środek ekranu |
| 2 | Zdanie o stracie stoi jasne przy podpowiedzi samouczka, jego „Zamknij” działa, a ramka podpowiedzi na nim nie leży. | sentence of D-529, D-536 i D-482 | Q2 | czy wstrzymać podpowiedź do zamknięcia komunikatu |
| 3 | Obwódka na przełączniku złączonych przycisków ma pod sobą ciemny pasek w kolorze tła, widoczny po obu stronach. | guidelines: styleguide | Q3 | czy przenieść obwódkę do środka przycisku |
| 4 | Po „Spróbuj ponownie” w panelu właściciela ekran dostaje fokus bez obwódki także po klawiaturze; przy wejściu na ekran reguła zostaje. | guidelines: styleguide | Q4 | czy usunąć obwódkę ze wszystkich ekranów |

## Out of scope

- Obwódka wokół całego ekranu przy wejściu na ekran klawiaturą (Q4); cykl tylko zapisuje, czy się pojawia.
