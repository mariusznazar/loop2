---
title: "loop2: reguły nie skaczą na telefonie na początku i końcu walki"
status: draft
created: 2026-12-31
updated: 2026-12-31
tags: [zadanie]
related: ["the project note of the author"]
---

# loop2: reguły nie skaczą na telefonie na początku i końcu walki

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Gdy walka się zaczyna albo kończy, reguły programu na telefonie zjeżdżają albo podjeżdżają pod palcem, nawet o ok. 100 px na dole dłuższej listy, więc gracz może dotknąć nie tej reguły.
- Powód, dla którego reguła nie może ruszyć, np. „trwa walka” albo „brakuje 1 × patyk”, dostaje własną linię tylko wtedy, gdy jest.
- Tak samo zmieniają wysokość wiersza plakietki „teraz” i „potem” oraz linie „teraz: …” i „potem: …” zwiniętej funkcji.

### To do

„Wiersz” to wiersz reguły w programie na ekranie przejścia mapy. Wzorem wyglądu są makiety wariantu A (ścieżki w Context).

1. Wysokość wiersza nie zależy od tego, czy reguła ma powód, jaki on jest, czy ma plakietkę i czy trwa walka. Dotyczy to telefonu i komputera, zwykłej reguły, zwiniętej funkcji i reguł rozwiniętej funkcji.
2. Telefon, zwykła reguła: kolumna po prawej znika, a zdanie reguły ma całą szerokość wiersza.
   - Na końcu linii czynności stoi czas, np. „10 min”, a przy regule walki w jego miejscu podpis „Twoja tura” albo „tura zwierzęcia”.
   - Pod czynnością jest stała linia w rozmiarze podpisu: po lewej powód w kolorze `warning`, po prawej „Wykonano {n}×”. Bez powodu lewa strona jest pusta.
3. Komputer, zwykła reguła: kolumna po prawej z czasem, „Wykonano” i podpisem tury zostaje. Powód stoi za czynnością, jak dziś, ale nie przechodzi do nowej linii.
4. Powód, który się nie mieści, kończy się na „…”. „Wykonano”, czas i podpis tury nigdy nie są ucięte.
5. Plakietki „teraz” i „potem” stoją po lewej, pod numerem reguły, a gdy są obie, jedna pod drugą. Nie nachodzą na numer, czynność, sąsiedni wiersz ani przycisk rozwijania funkcji. Na komputerze wiersz jest dlatego nie niższy niż 62 px.
6. Zwinięta funkcja ma pod nazwą jedną stałą linię zamiast dwóch: powód, a gdy go nie ma, numer i samą czynność reguły, która działa teraz, np. „4. Eksploruj”, bez warunku i bez słowa „teraz”.
   - Gdy żadna reguła funkcji nie działa teraz, linia podaje tę, która będzie następna. Gdy nie ma ani jednej, ani drugiej, ani powodu, jest pusta.
   - Gdy „teraz” i „potem” to dwie różne reguły tej funkcji, zwinięty wiersz ma tylko plakietkę „teraz”.
   - Na telefonie „Wykonano {n}×” stoi w tym wierszu na końcu linii warunku, tak jak dziś, żeby linia czynności miała całą szerokość.
   - Rozwinięta funkcja nie ma w swoim wierszu tej linii, bo powody i plakietki stoją, jak dziś, przy jej regułach niżej. „Wykonano” zostaje na końcu linii warunku.
7. Otwarta edycja reguły w przejściu mapy pokazuje pełny powód tej reguły pod jej zdaniem, u góry, w kolorze `warning`. Miejsce na niego jest stałe i mieści najdłuższy powód gry, na telefonie dwie linie, więc pojawienie się i zniknięcie powodu nie przesuwa reszty edycji. Dotyczy to też reguły funkcji otwartej z przejścia.
8. Na ekranie Programy, gdzie nie ma walki ani plakietek, wiersz na telefonie ma ten sam układ co w punkcie 2, z dwiema różnicami:
   - linia pod czynnością stoi tylko tam, gdzie jest „Wykonano” albo powód; jedyny powód na tym ekranie to „{rzecz} tu nie pasuje”, przy zwiniętej funkcji i przy jej regule;
   - najmniejsza wysokość 62 px z punktu 5 tam nie obowiązuje.
9. Znak „!” przy regule, która na pewno nie ruszy, stoi na telefonie po prawej, obok całego zdania reguły, z polem dotyku 48 × 48 px, także przy zwiniętej funkcji. Zdanie zwęża się tylko w wierszu, który ma znak. Na komputerze znak zostaje w kolumnie po prawej.
10. Styleguide `guidelines/styleguide-browser-view.md`, reguła „Program editor and the editing of a rule”, opisuje nowe miejsca powodu, czasu, „Wykonano”, podpisu tury, plakietek i znaku „!” oraz powód w edycji.

### Acceptance criteria

- W oknie 360 × 740 i w oknie 1280 × 720 każdy wiersz tego samego programu, bez znaku „!”, ma tę samą wysokość przed walką, w walce i po niej, także z długim powodem, z obiema plakietkami i z funkcją.
- Przy szerokości 360 px nazwa czynności w stałej linii zwiniętej funkcji jest czytelna w całości dla każdej czynności gry, także „Zaklnij płomykiem”. Ucięta może być tylko rzecz po „—”.
- Na telefonie nic nie przewija się w bok, a przyciski wiersza mają pole dotyku co najmniej 48 × 48 px.

### Questions to settle

- 1. Gdzie stoi powód, żeby wiersz nie zmieniał wysokości?
  - Answer: Wariant A: na telefonie w stałej linii pod czynnością, obok „Wykonano”; na komputerze za czynnością, bez łamania.
  - Not chosen:
    - wariant B, zawsze zarezerwowana linia pod każdą regułą — lista dłuższa o ok. 110–130 px na telefonie i 230–270 px na komputerze, z wieloma pustymi miejscami
    - wariant C, powód po prawej zamiast czasu i „Wykonano” — przy zablokowanej regule nie widać, ile razy zadziałała, długie powody są ucięte, a na telefonie więcej czynności łamie się na dwie linie
  - Source: Mariusz, 2026-12-31, przekazane przez doradcę dnia: „1 a”
- 2. Czy plakietki „teraz” i „potem” też przestają zmieniać wysokość wiersza?
  - Answer: Tak, stoją po lewej, pod numerem reguły. Przyjęty koszt: na komputerze najniższe wiersze rosną z 52–53 do 62 px, a plakietka jest dalej od prawej krawędzi.
  - Not chosen:
    - plakietki zostają po prawej — reguły dalej przesuwają się o ok. 20 px przy każdej zmianie czynności
  - Source: Mariusz, 2026-12-31, przekazane przez doradcę dnia: „2 a”
- 3. Co pokazuje zwinięty wiersz funkcji?
  - Answer: Jedną stałą linię: powód, a bez niego samą czynność, np. „4. Eksploruj”; plakietki stoją pod numerem, jak przy zwykłej regule. Przyjęty koszt: gdy teraz i potem to różne reguły funkcji, widać tylko „teraz”.
  - Not chosen:
    - zawsze zarezerwowane dwie linie — każdy zwinięty wiersz funkcji jest stale o jedną linię wyższy, zwykle pustą
    - bez zmiany — programy z funkcjami dalej skaczą o ok. 90 px
  - Source: Mariusz, 2026-12-31, przekazane przez doradcę dnia: „a, w razie czego mogę rozwinąć, więc nie jest to problem”; poprawka z plakietkami pod numerem i czytelną nazwą przy 360 px pokazana Mariuszowi przez doradcę dnia tego samego dnia
- 4. Gdzie przeczytać powód, który nie mieści się w linii?
  - Answer: W otwartej regule, pod jej zdaniem. Przyjęty koszt: jedno dotknięcie więcej.
  - Not chosen:
    - krótsze słowa w grze, np. „nieznane miejsce: patyk” — powody z kilkoma rzeczami i tak się nie mieszczą, a sens jest mniej jasny
    - nigdzie — gracz nie dowie się, czego brakuje, gdy ucięty jest koniec zdania
  - Source: Mariusz, 2026-12-31, przekazane przez doradcę dnia: „4 a”
- 5. Gdzie na telefonie stoi znak „!”, skoro kolumna po prawej znika?
  - Answer: Po prawej, obok całego zdania reguły, tylko w wierszu, który ma znak. Przyjęty koszt: w takim wierszu podpis tury może przejść do nowej linii, a powód zostać ucięty.
  - Not chosen:
    - w stałej linii pod czynnością, za „Wykonano” — powód też jest ucięty, a wiersz rośnie bardziej, do 101 px zamiast 95 px
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „5 a”

## Context

- Źródło: uwaga 3 w https://github.com/mariusznazar/loop2/pull/319.
- Makiety zrobione na prawdziwym ekranie gry, każda „przed walką” i „w walce”, w katalogu `the directory of the mockups in the author's private notes`: wzorem są `telefon_wariant_a.png`, `komputer_wariant_a.png`, `telefon_funkcja.png` i `komputer_funkcja.png`, a stan dzisiejszy pokazują `telefon_dzis.png` i `komputer_dzis.png`.
- Pomiar na `fb2698582`, okno 360 × 740 px, program z 12 regułami: wiersz „Zawsze → Wędruj” ma 51 px przed walką i 76 px w walce.
- Plakietki dokładają wierszowi do 21 px, także na komputerze.
- Zwinięty wiersz funkcji ma na telefonie 185 px przed walką i 97 px w walce.
- Na makiecie wariantu A cała lista ma na telefonie stale 1645 px (dziś 1746–1771), a na komputerze 1298 px (dziś 1245–1286).
- W linii zwiniętej funkcji jest na telefonie 200 px; najdłuższa nazwa czynności z numerem ma 121 px, a najdłuższa z rzeczą 222 px.
- Znak „!” przy regule, która na pewno nie ruszy (D-305), pojawia się rzadko i może zmienić wysokość wiersza, jak dziś. Makieta dwóch miejsc na telefonie: `telefon_wykrzyknik.png` w tym samym katalogu; znak stoi tam dla przykładu przy regułach 1.2 i 3.1, a wzorem jest wariant a).
- Wiersz rysują `RuleFrame` i `RuleSide` w `src/browser/view/rule-row.tsx`, linie funkcji `ActingLines` w `src/browser/view/function-rows.tsx`, a zdanie edycji element `rule-panel-sentence` w `src/browser/view/rule-panel.tsx`.
- Pliki, które zadanie zmieni (przewidywane):
  - kod: `src/browser/view/rule-row.tsx`, `src/browser/view/function-rows.tsx`, `src/browser/view/rule-panel.tsx`, `src/browser/view/program-panel.tsx` i być może `src/browser/view/function-editing.tsx`, `function-list.tsx` (powód dla edycji), `src/browser/program-panel.css`, `src/browser/program-functions.css`, być może `src/browser/tokens.css`;
  - testy: w `tests/view/` pliki `rule-plaques.test.mjs`, `rule-plaques-look.test.mjs`, `rule-turn-caption.test.mjs`, `rule-signs.test.mjs`, `function-rows.test.mjs`, `function-variable-rows.test.mjs`, `rule-editor.test.mjs` i inne, które czytają kolumnę po prawej, oraz test wysokości w `tests/browser/`;
  - dokumenty: `foundations/decisions.md`, `guidelines/styleguide-browser-view.md`.
- Porównanie z gałęziami w toku, 2026-12-31:
  - `task/porzadek-po-walce` (`558ce62c2`): wspólne są dwa pliki. W `src/browser/view/rule-row.tsx` tamta gałąź zmienia tylko import `turnOfRule`, a w `foundations/decisions.md` inną decyzję, o wczytywaniu zapisu gry. Zadania mogą iść obok siebie; gałąź scalana jako druga dołącza `main`.
  - `task/testy-zapisow-raz-na-grupe` (`2ee776727`): żadnego wspólnego pliku.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-308, bez zmiany: „A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech””. Także: „The rule whose action is being carried out names no reason why it could not start”.
- D-309, bez zmiany: „an ordinary rule whose condition holds is amber with the reason „trwa walka””.
- D-310, bez zmiany: „A program rule whose condition holds and whose action cannot be carried out names one reason”. Słowa powodów zostają, zmienia się tylko ich miejsce. Także: „it stands at that rule in place of its mark of D-305 and always on the folded row”, o powodzie „{rzecz} tu nie pasuje”.
- D-1147, zmienia się: „a rule of the copy with a function is one folded row, under which stand the rule of the function that acts now and the one that is next, each only where that rule belongs to this use.” Pod nazwą stoi jedna linia z punktu 6 To do.
- D-1147, zmienia się: „The lines under the folded row number a rule by its place in the function alone, such as „potem: 4.”. The plaques „teraz” (D-334) and „potem” (D-335) of a rule of a function stand on the folded row”. Numer zostaje, słowa „teraz:” i „potem:” znikają, a przy dwóch różnych regułach na zwiniętym wierszu stoi tylko „teraz”.
- D-293, zmienia się dla telefonu: „Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes, such as „10 min”, „tura” for an action of combat”. W wierszu na telefonie w miejscu „tura” stoi podpis tury.
- D-1263, bez zmiany: „A rule of a fight carries a caption that says whose turn it works in, „Twoja tura” or „tura zwierzęcia”.”
- D-93, bez zmiany: „every program rule of the copy the map run carries out shows how many times it fired in that map run, written as „Wykonano {n}×””.
- D-334, bez zmiany: „the row of that rule carries the plaque „teraz”, its word and its frame in `running`, and no other row carries it.”
- D-335, bez zmiany: „the row of that rule carries the plaque „potem”, its word and its frame in `positive`, and no other row carries it”. Wyjątek zwiniętej funkcji zapisuje D-1147.
- D-288, dochodzi powód w edycji: „The editing of a rule, on `panel` framed in `accent`, holds at its top „← Program” and the breadcrumb „Grupa {n} „{nazwa}” › Reguła {n.m}”, under them the rule as one sentence on `highlight`”.
- D-396, bez zmiany: „In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame”.

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-31

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | W przejściu mapy wysokość wiersza reguły nie zależy od powodu, plakietek ani walki, na telefonie i na komputerze. | decision (D-1370) | To do 1; przyjęte przez doradcę dnia w imieniu Mariusza, 2026-12-31: „I–IV tak” | usunąć tylko skok od „trwa walka”, a zostawić skoki od innych powodów i plakietek |
| 2 | Na telefonie powód stoi w stałej linii pod czynnością obok „Wykonano”, na komputerze za czynnością; za długi kończy się na „…”, a w całości stoi w otwartej regule pod jej zdaniem. | decision (D-1371) | pytania 1 i 4 | łamać długi powód do drugiej linii albo skracać jego słowa |
| 3 | Plakietki „teraz” i „potem” stoją po lewej, pod numerem reguły. | decision (D-1372) | pytanie 2 | zostawić plakietki w kolumnie po prawej |
| 4 | Zwinięta funkcja ma jedną stałą linię: powód, a bez niego numer i czynność reguły, która działa teraz albo będzie następna; gdy to dwie różne reguły, widać tylko „teraz”. | decision (D-1373), zmienia D-1147 | pytanie 3 | zostawić linie „teraz: …” i „potem: …” albo zarezerwować dwie |

## Out of scope

- Zakładki i przyciski pod wierszem zwierzęcia przesuwają się o jego wysokość, gdy strona nie jest przewinięta: przyjęte przy scaleniu PR 319 (punkt 6).
- Zmiana wysokości, którą wywołuje gracz: rozwinięcie funkcji, wyjaśnienie znaku „!”, zmiana reguły.
