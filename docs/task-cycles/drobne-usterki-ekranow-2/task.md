---
title: "loop2: drobne usterki ekranów znalezione 23 i 24 grudnia"
status: draft
created: 2026-12-24
updated: 2026-12-24
tags: [zadanie]
related: "the project's note"
---

## Po co to

- **Jak jest dziś:** z siedmiu zgłoszonych punktów w grze zostały dwie usterki. Po wygranej walce, gdy gra staje na odkryciu, wiersz „Teraz” dalej mówi „Walczy z wilkiem”, choć walka się skończyła. W przewiniętym oknie „Autorzy grafiki” krzyżyk zamykania leży na tekście.
- **Kto to odczuwa:** pierwszą każdy gracz po pierwszym pokonanym wilku, drugą każdy, kto przewinie listę autorów.
- **Co jeśli nic:** nic nie ginie; tekst i obraz mówią co innego, a część zdania o licencji jest zasłonięta.

# loop2: tekst „Teraz” po walce i krzyżyk w oknie „Autorzy grafiki”

Status: ready for cycle
Project relation: independent
Defect introduced by: https://github.com/mariusznazar/loop2/pull/214

## Description

### Need

- Gdy walka się rozstrzygnie, a w tej samej minucie gra staje na odkryciu, gracz czyta „Walczy z wilkiem” tak długo, jak trwa pauza. Scena pokazuje już spokojną postać i znaki odkrytych rzeczy, a łup leży w plecaku.
- W oknie „Autorzy grafiki” krzyżyk „✕” leży na tekście prawie przy każdym położeniu przewiniętej listy i zasłania do 32 px wiersza na komputerze, a do 39 px na telefonie, często słowa o licencji.

### To do

1. Wiersz „Teraz” mówi „Walczy z …” od minuty ataku do minuty przed rozstrzygnięciem walki. Od minuty rozstrzygnięcia mówi to, co w każdej innej minucie: czynność, którą postać w niej zaczęła, z ikoną, numerem reguły, minutami i paskiem, albo „Czeka — żadna reguła nie pasuje”. Śmierć i rozwiązanie mapy mają pierwszeństwo jak dziś.
2. Wiersz „Potem” w minucie rozstrzygnięcia mówi to, co w każdej innej minucie poza walką: regułę, którą gra wybierze po zakończeniu czynności z „Teraz”. Plakietki „teraz” i „potem” w programie stoją przy tych samych regułach, które nazywają oba wiersze.
3. W oknie „Autorzy grafiki”, na komputerze i w arkuszu telefonu, nagłówek „Autorzy grafiki” i „✕” stoją w miejscu w jednym wierszu, a przewija się tylko lista pod nimi. „✕” nie leży na tekście przy żadnym położeniu listy.
4. D-147, D-334 i D-335 dostają zmiany z *Decisions in play*, także w polach *Verification*, *Rationale* i *Rejected*. Testy, które trzymają zmieniane zdania, idą za nową treścią. `guidelines/styleguide-browser-view.md`, reguła „A block over the screen closes where the click lands”, dostaje zdanie o „✕” z wiersza 4 *Settlements to record*.
5. Testy: „Teraz” i „Potem” w minucie rozstrzygnięcia, z czynnością i z czekaniem, także na pauzie odkrycia; okno „Autorzy grafiki” w prawdziwej przeglądarce, w obu układach, z listą przewiniętą na początek, w środek i na koniec, w którym „✕” nie leży na tekście.

### Acceptance criteria

- W uruchomionej grze, w obu układach, na pauzie odkrycia po pierwszym pokonanym wilku „Teraz” nie mówi o walce.
- Opis prośby o scalenie pokazuje zrzuty obu miejsc, w obu układach, przed zmianą i po niej.

### Questions to settle

- Q1. Co mówi „Teraz” w minucie, w której walka się rozstrzygnęła?
  - Answer: To, co postać zaczęła w niej robić, zawsze, także bez odkrycia. Zmienia D-147 i D-334, a D-335 traci wyjątek. Słaby punkt: przy zwykłej walce napis o walce znika minutę wcześniej, czyli o 1 s przy 1×.
  - Not chosen:
    - tylko gdy gra stoi na odkryciu — drugi wyjątek w tych samych decyzjach, a zwykła pauza gracza w tej minucie dalej przeczy obrazowi
    - zostawić — każdy gracz zobaczy sprzeczność po pierwszym pokonanym wilku
  - Source: doradca dnia, 2026-12-24, „1 a, 2 a, 3 a, wiersz: tak”; odpowiada z upoważnienia Mariusza w tej sesji
- Q2. Jak „✕” okna „Autorzy grafiki” schodzi z tekstu?
  - Answer: Nagłówek i „✕” stoją w miejscu, przewija się tylko lista pod nimi. Słaby punkt: widoczna część listy jest niższa o wysokość nagłówka.
  - Not chosen:
    - pusty pas szerokości „✕” z prawej strony listy — na telefonie tekst węższy o 48 px i dłuższa lista
    - zostawić — licencje zostają częściowo zasłonięte
  - Source: doradca dnia, 2026-12-24, „1 a, 2 a, 3 a, wiersz: tak”; odpowiada z upoważnienia Mariusza w tej sesji
- Q3. Czy obrazek w oknie, które otwiera nową część gry, ma na telefonie pokazywać więcej postaci niż jedną?
  - Answer: Nie, zostaje i wypada z zadania; D-272 opisuje ten obrazek właśnie z jedną postacią. Słaby punkt: postać na obrazku bywa inna niż ta z tytułu okna.
  - Not chosen:
    - więcej postaci — nowy wygląd: zmiana D-272, układ obrazka i wybór Mariusza
  - Source: doradca dnia, 2026-12-24, „1 a, 2 a, 3 a, wiersz: tak”; odpowiada z upoważnienia Mariusza w tej sesji

## Context

- Sprawdzone 2026-12-24 w lokalnej kopii gry w Chromium, komputer 1280 × 720 i telefon 360 × 740 z dotykiem, na `main` 6f6a61a5.
- Punkty 1–4 zgłoszenia naprawiła już prośba https://github.com/mariusznazar/loop2/pull/236, scalona 23 grudnia po tamtym sprawdzeniu:
  - obwódka na tempie ma pod sobą ciemny pasek i widać wszystkie jej boki;
  - panel właściciela po „Spróbuj ponownie” z klawiatury nie ma obwódki;
  - „Zamknij” komunikatu działa przy otwartej podpowiedzi, a podpowiedź zostaje;
  - okno „Zacznij od nowa” ma 704 px na ekranie 720 px i 724 px na ekranie 740 px, a oba przyciski widać przy każdym zestawie pól.
- Punkt 5, znak czynności przy prawej krawędzi sceny: nieodtworzony. Przez 22 s wyprawy w każdym układzie, z „Eksploruj”, „Wędruj” i „Zbierz”, znak sięgał prawej krawędzi, ale jej nie przekroczył (najwięcej 0,3 px), a scena ucina wszystko, co by za nią wyszło.
- Punkt 7, przycisk „Zwiń grupę” na telefonie: to nie usterka. Rysunek ma 40 × 40 px, ale dotyk działa na 48 × 48 px, tak jak każą D-396 i D-500. Zmierzone na ekranie wyprawy i na Programach; pilnuje tego też stały test w przeglądarce.
- Pozostałe okna z „✕”, szczegóły rzeczy ze skrzynki (29 rzeczy, oba układy) i karta rzeczy w Wiedzy (31 rzeczy, telefon), nie przewijają się na sprawdzonych rozmiarach i „✕” nie leży w nich na tekście.
- Tekst po walce: (a screenshot in the author's notes)
- Okno autorów: (a screenshot in the author's notes) (a screenshot in the author's notes)
- Wejścia do kodu: `nowLine` w `src/browser/sim/now-next.ts` i `nextLine` w `src/browser/sim/run-readouts.ts` (warunek `resolveMinute === run.minute` w obu); `CreditsWindow` w `src/browser/view/credits-section.tsx`, `.credits-window` w `src/browser/credits.css`, blok nad ekranem w `src/browser/view/over-screen.tsx` i `src/browser/over-screen.css`.
- Zdania o minucie rozstrzygnięcia trzymają testy w `tests/sim/encounters.test.mjs` i `tests/sim/rule-signs.test.mjs`.
- Zadanie „walka cios po ciosie” zmienia rysunek walki, a nie „Teraz” i „Potem”. Z D-147 przytacza tylko zdanie o ciosie, który nie zabiera zdrowia, więc nie ma czego godzić. Po nim pokonane zwierzę leży na obrazie odkrycia, więc walka też wygląda na skończoną.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-147 — zmiana (Q1). Dziś: „„Teraz” reads „Walczy z wilkiem” throughout the combat minutes, including the resolution minute even if the next ordinary action starts there, while death or completion takes precedence”. Po zmianie: przez minuty walki przed minutą rozstrzygnięcia; od niej „Teraz” mówi, co postać robi. Uzasadnienie dostaje powód: na pauzie odkrycia tekst przeczył obrazowi.
- D-334 — zmiana (Q1). Dziś: „In the minutes of an attack the row holds „Walczy z wilkiem” alone”, a *Verification*: „in every minute of an attack, the minute of its resolution included”. Po zmianie minuta rozstrzygnięcia nie należy do minut, w których wiersz mówi o walce.
- D-335 — zmiana (Q1). Dziś: „In the minute an attack resolves, where „Teraz” still reads the fight, the row names the rule of the action that the game started in that minute.” To zdanie i jego część w *Verification* znikają; obowiązuje reguła ogólna wpisu. Z *Rejected* znika „the rule after the action that starts in the minute an attack resolves — that action stands in no row, so the row would skip a step”, bo „Teraz” nazywa już tę czynność. Warianty niewybrane w Q1 wchodzą do *Rejected* zmienianych wpisów ze swoimi powodami.
- D-27 — bez zmiany: „The window of the credits stands in the middle of the screen in the computer layout, its list scrolling in it where the list is longer than the window, and in the phone layout it is a sheet that slides in from the bottom of the screen […]; it closes with „✕”, with a click outside it and with Escape.”
- D-396 — bez zmiany: „Every control of the phone layout […] has a touch target at least 48 px high and 48 px wide”. Dotyczy „✕”.
- D-272 — bez zmiany (Q3): „The picture at the top of a window of the tutorial that opens a new part of the game is the middle of the band of Siedziba — the clearing, the campfire in the middle, the chest at the right and a character at the left”.
- Niezmiennik `rule-state-from-pick` — bez zmiany treści: „Teraz” mówi o walce „in the minutes of an attack” tak, jak podaje D-147.

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-24

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | „Teraz” mówi o walce tylko do minuty przed jej rozstrzygnięciem; od minuty rozstrzygnięcia mówi, co postać robi, a śmierć i rozwiązanie mapy mają pierwszeństwo | sentence of D-147 | Q1 | czy tekst walki znika zawsze, czy tylko na pauzie odkrycia |
| 2 | Minuta rozstrzygnięcia nie należy do minut, w których wiersz „Teraz” mówi „Walczy z …” | sentence of D-334 | Q1 | czy w tej minucie wiersz ma ikonę, numer reguły, minuty i pasek |
| 3 | „Potem” w minucie rozstrzygnięcia nie ma wyjątku: nazywa regułę, którą gra wybierze po czynności z „Teraz” | sentence of D-335 | Q1 | czy „Potem” powtarza regułę, którą nazywa już „Teraz” |
| 4 | „✕” bloku nad ekranem nie leży na tekście, który się pod nim przewija | guidelines: styleguide | wiersz zaproponowany przez agenta, przyjęty: doradca dnia, 2026-12-24, „wiersz: tak” | czy ta sama wada może wrócić w następnym oknie z „✕” |

## Out of scope

- Pliki sceny wyprawy i przebieg walki: chwila rozstrzygnięcia, tury i losowanie.
- Akapit walki w kronice i w oknie końca wyprawy.
- Lista autorów na karcie logowania.

## Podjęcie

```text
/the-way-implement-task the task's note in the author's backlog — zadanie: loop2: drobne usterki ekranów znalezione 23 i 24 grudnia
```
