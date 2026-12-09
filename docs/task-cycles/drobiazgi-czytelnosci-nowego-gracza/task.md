---
title: "loop2: drobiazgi czytelności dla nowego gracza — samouczek widoczny na tle gry, droga z ekranu postaci do mapy, „Dodaj regułę z tym” usunięte, „Wytwórz” odsłonięte przez pierwszy składnik przepisu"
status: draft
created: 2026-12-08T21:19
updated: 2026-12-08
tags: [zadanie]
related: "the project note of the Loop project"
---

# loop2: drobiazgi czytelności dla nowego gracza — samouczek widoczny na tle gry, droga z ekranu postaci do mapy, „Dodaj regułę z tym” usunięte, „Wytwórz” odsłonięte przez pierwszy składnik przepisu

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Nowy gracz trafia w pierwszych przejściach na cztery miejsca, które go gubią; Mariusz odczuł je przy przejściu gry 6.12.2026 (uwagi 4, 7, 9 i 10a).
- Podpowiedzi samouczka łatwo przeoczyć, bo mają to samo tło co reszta ekranu: blok na `panel`, ramka w `window-frame`, tekst w `text-secondary` (`src/browser/styles.css`, reguła `.hint`).
- Z ekranu Postać nie prowadzi żaden odnośnik do wyboru mapy; na górze stoi tylko „← Siedziba” (D-280).
- „Dodaj regułę z tym” na pasku odkrycia dopisuje regułę na końcu pierwszej grupy kopii, czyli w miejscu, którego gracz nie wybrał, i nie mówi, co robi (D-313).
- „Wytwórz” odsłania dopiero pierwszy zebrany mech, choć kieł i skóra wilka mogą już leżeć w plecaku (D-121).
- Co jeśli nic: gracz przeocza podpowiedzi, cofa się z ekranu postaci przez menu, klika przycisk, który psuje mu kolejność reguł, i nosi przedmioty, z którymi nie wie, co zrobić; część graczy odpadnie, zanim zrozumie grę.

### To do

1. Podpowiedź samouczka ma własny kolor tła, inny niż każde tło gry i niż każdy kolor sygnałowy (`discovery`, `positive`, `warning`, `danger`, `selected`), i tekst w `text`, jaśniejszy niż dzisiejszy `text-secondary`; ramka w `window-frame` zostaje (pytanie Q2). Kolor jest nową rolą tła w tabeli ról styleguide'u, z progami kontrastu D-42 wobec tekstu podpowiedzi, jej ramki i jej „✕” w spoczynku i pod kursorem; reguła styleguide'u „Hints of the tutorial”, D-40, D-42 i niezmiennik `design-token-contrast` mówią o nowym tle zamiast `panel`, bo styleguide wymaga: „Nowa rola albo nowa para wymaga zmiany decyzji ról, D-42 i niezmiennika razem”.
2. Na ekranie Postać, w ramce tego, co postać robi (D-447), stoi odnośnik „Wybierz mapę →” do `#/mapy` jako ostatnia linia ramki — pod „W obozie”, a gdy stoi linia zatrzymanej pętli, pod nią — tylko wtedy, gdy ramka mówi „W obozie”; w przejściu i w pętli go nie ma (pytanie Q3). Karta postaci w Siedzibie, która pokazuje tę samą linię stanu, odnośnika nie dostaje.
3. „Dodaj regułę z tym” znika z paska odkrycia nad programem i z okna końca przejścia, razem z powodem wyłączonego przycisku (`ADD_RULE_REASON` w `src/browser/sim/data/hints.ts`) i z kodem, który budował regułę z odkrycia (`src/browser/view/discovery-rule.ts`); pasek zostaje z tym, co odkryto, zdaniem o regule dopisanej przez grę (D-312) i „Wznów”, a okno końca nazywa odkrycie bez przycisku (pytanie Q1).
4. „Wytwórz” wchodzi do Zrozumienia w minucie gry, w której do plecaka po raz pierwszy trafia egzemplarz dowolnego przedmiotu będącego składnikiem jakiegoś przepisu w danych gry — przez „Zbierz”, obchód albo z pokonanego stworzenia (pytanie Q4). Zdobycz, która przepadła, bo plecak nie miał na nią miejsca (D-480), „Wytwórz” nie odsłania. Pierwszy zebrany mech nadal przynosi opatrunek.
5. Podpowiedź pierwszej zmiany programu nie zasłania pola nazwy, które otwiera pierwsze „Zapisz jako nowy program” na ekranie przejścia: gracz wpisuje nazwę bez zamykania podpowiedzi „✕”. Dziś pole jest nieosiągalne, dopóki gracz nie zamknie podpowiedzi. Sposób (położenie podpowiedzi, kolejność warstw, ukrycie podpowiedzi na czas pola) wybiera cykl. Źródło: https://github.com/mariusznazar/loop2/pull/205, „Findings outside the task's scope” 1 (dopisane przez doradcę dnia 9.12.2026 — ten sam obszar co punkt 1).

### Acceptance criteria

- Gdy wcześniejsze „Wytwórz” sprawia, że drzewa umiejętności wytwarzania wchodzą do Zrozumienia wcześniej niż dziś (D-195), opis prośby o scalenie mówi, co to zmienia w przebiegu gry — które drzewa i przy jakim odkryciu teraz przychodzą — a nie tylko, że poprawiono test (doradca dnia w imieniu Mariusza, 8.12.2026: „cykl ma to opisać w PR-ze jako skutek dla przebiegu gry, nie tylko jako poprawiony test”).

### Questions to settle

- Q1. Co z przyciskiem „Dodaj regułę z tym” — na pasku odkrycia i w oknie końca przejścia?
  - Answer: Usunąć z obu miejsc, razem z napisem, który tłumaczy, czemu przycisk jest wyłączony; pasek dalej mówi, co odkryto, i ma „Wznów”, a regułę gracz dopisuje sam, przez „+ reguła”, w wybranym przez siebie miejscu. D-313 zostaje wycofana, a D-122 traci wzmiankę o przycisku. Podpowiedź 4 już mówi, że regułę dopisuje się przy odkryciu.
  - Not chosen:
    - Usunąć przycisk i dać na pasku przy każdym odkryciu stałe zdanie, np. „Dopisz regułę z tym tam, gdzie pasuje w twoim programie (+ reguła).” — powtarza podpowiedź 4, tylko że stoi przy każdym odkryciu; koszt jak przy usunięciu i nowy tekst w danych gry.
    - Zostawić przycisk, ale niech gracz wskaże, gdzie wstawić regułę (wybór grupy i pozycji) — nowa interakcja do zaprojektowania, najdroższa droga.
  - Source: Mariusz 6.12.2026: „Przy odkryciu czegoś nowego pojawia się przycisk dodaj regułę z tym - pomijając to, że przycisk nazywa się debilnie, to chyba nie rozumiem co miałby robić.”; Mariusz 8.12.2026: „moim zdaniem nie ma zastosowania, bo skąd gra ma wiedzieć w którym miejscu programu gracza dodanie nowej reguły "z tym" ma sens? moim zdaniem to jest do wywalenia, albo do zakomunikowania w zupełnie inny sposób”; doradca dnia w imieniu Mariusza 8.12.2026: „1 a […] Pyt. 1: usunąć z obu miejsc, za pierwszą częścią jego słów „do wywalenia”. Podpowiedź 4 już mówi, że regułę dopisuje się przy odkryciu.”
- Q2. Jak podpowiedź samouczka ma się wyróżniać na tle gry?
  - Answer: Własny kolor tła, odcień spoza kolorów sygnałowych gry, i jaśniejszy tekst; ramka zostaje; kontrast sprawdzony w styleguide. Zmienia D-40 o rolach kolorów.
  - Not chosen:
    - Tło zostaje szare, wyróżnia się tylko ramka, jaskrawa we własnym kolorze, plus jaśniejszy tekst — koszt nieco niższy, środek bloku dalej wygląda jak zwykły panel.
    - Tylko jaśniejszy tekst i nagłówek „Podpowiedź”, bez nowego koloru — blok dalej szary na szarym, nie usuwa tego, co Mariusz opisał.
  - Source: Mariusz 6.12.2026: „Ekran samouczka jest mało widoczny i zlewa się z grą. Wydaje mi się, że dobrze by było go sprawić lepiej widzialnym.”; doradca dnia w imieniu Mariusza 8.12.2026: „2 a […] Pyt. 2: własny kolor tła spoza kolorów sygnałowych i jaśniejszy tekst, z kontrastem sprawdzonym w styleguide.”
- Q3. Gdzie na ekranie Postać stoi droga do wyboru mapy i kiedy?
  - Answer: Odnośnik „Wybierz mapę →” w ramce tego, co postać robi, pod „W obozie”, do katalogu map; stoi tylko wtedy, gdy postać jest w obozie, czyli gdy da się ją wysłać. Zmienia D-447 i D-280.
  - Not chosen:
    - Odnośnik „Mapy →” na górze ekranu, obok „← Siedziba”, zawsze widoczny — zmienia tylko D-280, ale gdy postać jest w przejściu albo w pętli, prowadzi na ekran, z którego nie da się jej wysłać.
  - Source: Mariusz 6.12.2026: „Wybieram sobie ekran postaci i trochę nie rozumiem dlaczego z tego ekranu w żaden sposób nie kierujemy do mapy - tutaj powinien być przynajmniej przycisk wybierz mapę czy coś w tym rodzaju.”; doradca dnia w imieniu Mariusza 8.12.2026: „3 a […] Pyt. 3: odnośnik w ramce stanu, tylko gdy postać jest w obozie.”
- Q4. Który przedmiot odsłania „Wytwórz”?
  - Answer: Pierwszy egzemplarz dowolnego przedmiotu, z którego można wytworzyć inny przedmiot, który trafi do plecaka; zdobycz z pokonanego stworzenia też się liczy, bo uwaga dotyczyła kła i skóry wilka. Składnik „dowolnego przepisu w danych gry” i „przepisu dostępnego tej postaci” znaczą dziś to samo: archetyp nie filtruje przedmiotów, a jedyny archetyp, Mag żywiołów, ma wśród predyspozycji wszystkie umiejętności, które rośnie wytwarzanie.
  - Source: Mariusz 6.12.2026: „wytwórz pokazało mi się dopiero po zebraniu mchu, a wcześniej nie mogłem z niego korzystać” (miał wtedy w plecaku kieł i skórę wilka); Mariusz 8.12.2026: „wytwórz powinno się otwierać przy zebraniu jakiegokolwiek przedmiotu, z którego można wytworzyć inne przedmioty”; D-120: „an archetype never filters items”; `src/browser/sim/data/archetypes.ts` przy `f38cb91e`, `predispositions` Maga żywiołów z `campfireCrafting`, `eating`, `tending` i `toolmaking`; `src/browser/sim/data/skills.ts` przy `f38cb91e`, pary `{ action: "craft", item: … }` w `grownBy` tych umiejętności; doradca dnia w imieniu Mariusza 8.12.2026: „Rozstrzygnięcie „Wytwórz” przyjmuję.”

## Context

- Źródło zadania: uwagi Mariusza z przejścia gry 6.12.2026 i jego odpowiedzi w sesji przeglądu tych uwag 8.12.2026; na pytania Q1–Q3 i na rozstrzygnięcie Q4 odpowiedział 8.12.2026 doradca dnia w imieniu Mariusza; stan kodu odczytany z `main` przy `f38cb91e`.
- Zasada, że gra ma być co najmniej tak czytelna jak stara gra, przestała obowiązywać (Mariusz 8.12.2026); rozstrzygnięcia tego zadania się na niej nie opierają.
- Podpowiedź samouczka: wspólna kontrolka `src/browser/view/controls/react-hint.tsx`, wygląd w `src/browser/styles.css` (komentarz i reguła `.hint` pod komentarzem, który zaczyna się od „the hints stands in one place that takes no height”), wartości kolorów w `src/browser/tokens.css`, próbka na stronie wszystkich stanów (reguła styleguide'u „The kitchen-sink page”).
- Reguły styleguide'u (`guidelines/styleguide-browser-view.md`), których zdania o zmienionych rzeczach trzeba poprawić: tabela ról (wiersze `panel` i `window-frame`), „Hints of the tutorial” (zdanie „Tło `panel`, ramka w `window-frame` o grubości `--frame-width`, bez cienia (D-40); tekst w `text-secondary`, jako wyjaśnienie.”), „The screen Postać” (w *Bad* „ramka z nagłówkiem albo z przyciskiem innym niż „Zatrzymaj””) i „The end-of-run window” (punkty o „Dodaj regułę z tym” i o powodzie wyłączonego przycisku).
- Ekran Postać: `src/browser/view/character-screen.tsx` (ramka `character-screen-status`); adres katalogu map bez wybranej mapy to `#/mapy`, na którym stoi „Wybierz mapę z listy.” (D-331). Zadanie the task note about the move between screens (PR #187) dodało drogę z ekranu przejścia do postaci, nie z postaci do mapy.
- „Dodaj regułę z tym”: `src/browser/view/discovery-band.tsx`, `src/browser/view/discovery-rule.ts`, `src/browser/view/end-window.tsx`, `src/browser/view/end-window-lines.ts`, `src/browser/view/run-screen.tsx`, `src/browser/view/program-panel.tsx`, `src/browser/run-screen.css`; testy, które go nazywają, m.in. `tests/view/discovery-rule.test.mjs`, `tests/view/add-rule-reason.test.mjs`, `tests/view/discovery-band.test.mjs`, `tests/view/end-window.test.mjs`.
- Podpowiedź 4 przy pasku odkrycia mówi: „Przy każdym odkryciu gra staje, żebyś mógł dopisać regułę z tym, co postać poznała. Co leży na odkrytych polach, pokazuje zakładka „Teren”.” (`src/browser/sim/data/hints.ts`, `HINTS.discovery`) — przycisku nie nazywa, więc po jego usunięciu zostaje prawdziwa (D-482).
- „Wytwórz”: odkrycia liczy `src/browser/sim/understanding.ts` (funkcje `happened` i `newlyRevealed`); zdarzenie „gathered” powstaje dziś tylko przy „Zbierz” i obchodzie, a pokonany wilk odsłania przedmioty zdarzeniem „beaten”, także gdy w plecaku zabrakło miejsca na zdobycz (D-128).
- Drzewa, które rośnie wytwarzanie (np. „Wytwarzanie prostych narzędzi” z parami „Wytwórz — sznur” i „Wytwórz — tłuk”, `src/browser/sim/data/skills.ts`), wchodzą do Zrozumienia z pierwszą parą czasownika i celu, którą Zrozumienie zna (D-195), więc z wcześniejszym „Wytwórz” mogą wejść wcześniej; dotyczy to m.in. testu D-121 „„Napraw” entering with its tree, in the game minute the first fibre is gathered” (`foundations/decisions.md`, ok. linii 8235) i `tests/sim/discovery.test.mjs`.
- Odnośnik „Wybierz mapę →” stoi przy „W obozie” także wtedy, gdy przejście innej postaci czeka; ekran Mapy mówi wtedy przy nieaktywnym „Wejdź”, dlaczego (D-287).
- Najwcześniejszym składnikiem w typowym przejściu jest patyk (przepis na drewno na opał), więc „Wytwórz” przyjdzie zwykle z pierwszym zebranym patykiem, na tym samym pasku odkrycia co „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal” i ognisko.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- **D-40 — What do the neutral roles of the browser view mean?** Obecne brzmienie: „In the browser view the background `page` means that here is the game, `panel` a block set apart, […] Each of the five stands as text on `page`, `panel`, `highlight`, `rule-winning` and `rule-running`, and `text` is the text each of these backgrounds is written with.” oraz „`window-frame` means that this block is a window lying over the screen beneath it, the frame of a hint (D-482) or a rule's or rule group's window (D-288), at a contrast ratio of at least 3:1 against the colours it touches (D-42).” Zmiana (Q2): podpowiedź samouczka dostaje własną rolę tła, odcień spoza kolorów sygnałowych, z tekstem w `text` zamiast `text-secondary`; ramka zostaje w `window-frame`, z progiem 3:1 także wobec nowego tła.
- **D-42 — Which accessibility requirements does the browser view keep?** Obecne brzmienie: „Every role of the kind text but `text-disabled`, the signal colours included, has a contrast ratio of at least 4.5:1 on `page`, `panel`, `highlight`, `rule-winning` and `rule-running` […]” oraz „`window-frame` is also the frame of a hint of the tutorial (D-482), with a contrast ratio of at least 3:1 against the colours it touches.” Zmiana (Q2): nowe tło podpowiedzi dostaje swoje pary kontrastu — tekst podpowiedzi, ramka w `window-frame` i „✕” — w tej decyzji i w niezmienniku `design-token-contrast`.
- **D-121 — What brings each action, item and condition of the first maps into the Understanding?** Obecne brzmienie: „[…] the first gathered moss brings the bandage and „Wytwórz”, and the first piece of the bandage crafted brings „Opatrz”.” Zmiana (Q4): „Wytwórz” przynosi pierwszy egzemplarz dowolnego składnika przepisu, który trafi do plecaka — zebrany, z obchodu albo z pokonanego stworzenia, a zdobycz, która przepadła z braku miejsca, go nie przynosi; pierwszy zebrany mech przynosi nadal opatrunek.
- **D-128 — Where does what reveals an action, an item, a condition or a creature stand?** Obecne brzmienie: „What reveals each action, item, condition and creature of the game stands in the data files beside that action, item, condition or creature, as one of the kinds of revealing event the simulation handles, such as the first chill, the first gathered piece of an item or an attack naming its creature […]. An action, an item, a condition or a creature revealed by a kind of revealing event the simulation already handles is added, or what reveals it is changed, by a change of data alone.” Zadanie jej nie zmienia: to, co odsłania „Wytwórz”, dalej stoi w danych przy tej czynności.
- **D-122 — What does a map run do, and what does the player see, when something is discovered?** Obecne brzmienie: „A band in the role `discovery` above the program names what was discovered and the program rule the game wrote, the discoveries of one game minute in one band, with „Dodaj regułę z tym” and „Wznów”, […] the end-of-run window (D-368) takes the place of the pause and names that discovery in its part about what happened, with the text of the band in the role `discovery` and with „Dodaj regułę z tym”, until „Restart” or „Zakończ”, and the band does not stand.” Zmiana (Q1): pasek ma tylko „Wznów”, a okno końca nazywa odkrycie bez przycisku.
- **D-313 — What does „Dodaj regułę z tym” do?** Obecne brzmienie: „„Dodaj regułę z tym” in the band of a discovery adds a program rule at the end of the copy's first rule group and opens the window of the rule on the field it filled from the discovery: […] The same button stands in the end-of-run window where the window names a discovery of the game minute of the end (D-122) […]. Wherever the button is disabled, in the band or in the end-of-run window, a reason for it stands at the button for as long as it is disabled, its words in the game's data (D-18).” Zmiana (Q1): decyzja wycofana — przycisku nie ma.
- **D-447 — What does the screen Postać say of what the character does now?** Obecne brzmienie: „[…] The frame shows no current action of the character and holds no button but „Zatrzymaj”.” Jej *Rejected* odrzucało „buttons as in loop, the way back to the map run, the pick of a map and the start of an earning loop”. Zmiana (Q3): ramka przy „W obozie” trzyma też odnośnik „Wybierz mapę →” do `#/mapy`; karta postaci w Siedzibie, która pokazuje tę samą linię, go nie dostaje.
- **D-280 — Which screens does the game have, and how does the player move between them?** Obecne brzmienie: „[…] the link „← Siedziba” at the top of the screen Postać leads to Siedziba, both in the computer layout and in the phone layout, where each, a link that stands by itself as a control, holds the touch target of D-396.” Zmiana (Q3): z ekranu Postać postaci w obozie prowadzi też odnośnik „Wybierz mapę →” do ekranu Mapy.
- **D-482 — How does the game teach a new player?** Obecne brzmienie: „[…] A change that makes a hint's sentence untrue, or no longer the whole truth about the game, corrects that sentence in the same change.” oraz „A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; […]” Zadanie jej nie zmienia: podpowiedź dalej leży w ramce nad ekranem, a podpowiedź 4 zostaje prawdziwa po usunięciu przycisku.

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-08

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Przycisk „Dodaj regułę z tym” usunąć z obu miejsc, z paska odkrycia i z okna końca przejścia, razem z powodem wyłączonego przycisku. | sentence of D-122 | pytanie Q1 (wybór Mariusza przez doradcę dnia) | czy zostawić przycisk w oknie końca przejścia albo czy wycofać D-313, czy tylko ją zmienić |
| 2 | Podpowiedź samouczka ma własny kolor tła spoza kolorów sygnałowych i jaśniejszy tekst, z kontrastem sprawdzonym w styleguide. | sentence of D-40 | pytanie Q2 (wybór Mariusza przez doradcę dnia) | czy wyróżnić podpowiedź samą ramką, czy kolorem tła, i czy nowy kolor to nowa rola |
| 3 | Na ekranie Postać odnośnik „Wybierz mapę →” stoi w ramce stanu, tylko gdy postać jest w obozie. | sentence of D-447 | pytanie Q3 (wybór Mariusza przez doradcę dnia) | czy odnośnik stoi na górze ekranu i zawsze, czy w ramce i tylko w obozie |
| 4 | „Wytwórz” otwiera się przy zebraniu jakiegokolwiek przedmiotu, z którego można wytworzyć inne przedmioty, także zdobyczy z pokonanego stworzenia. | sentence of D-121 | pytanie Q4 | czy zdobycz z pokonanego wilka liczy się jako zebranie i czy liczy się każdy przepis, czy tylko przepisy dostępne postaci |

## Out of scope

none
