# Handoff: executor of slice 7, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. Your stage is the executor of one slice: make this slice alone, commit it by path, and return before any review.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "a slice, or the retry of a slice".
- Slice 7. Base of the slice: `29ba6cee51e171c60fb571769b90f1e8381a3eee`. Head you start from: `29ba6cee51e171c60fb571769b90f1e8381a3eee`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`. Spec: none. Read of both only what stands below or what *Read* names.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. The plan marks no risk on this slice.
- Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/executor-7-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-7/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.
- This computer is low on memory. Run the focused checks of the slice, one command at a time; never the whole suite (`npm test` with no file), and no test in the background beside another.
- The dependencies of the worktree are installed.

## Notes of the orchestrator

- The entries your goal makes true (D-458 and D-380) stand as the foundation step wrote them; you write no foundation entry. D-380's binding sentences stand at 599 of 600 words, so a change of them is no part of your slice.
- Slices 1 to 6 are made. The toporek's row stands in `src/browser/sim/data/items.ts` under the identifier `stoneHatchet`; it is the one item of a pocket the data keep piece by piece. The saved game is of version 17.
- The line numbers the task gives for the tests that quote D-380's third paragraph have moved: `tests/sim/gear-wear.test.mjs:250` and `:320`, `tests/sim/gear-combat-wear.test.mjs:215` and `:399`, and `tests/sim/pressure.test.mjs:224` at the head.
- At the head you start from, `python -B .the-way/elements/common/foundation_check.py` exits 1 with 6 errors: the five quotations above and one in `tests/sim/skills.test.mjs`, which belongs to slice 8.
- For the walk, a state with a toporek in a pocket and the items the reasons need can be composed as `.claude/skills/loop2-play/SKILL.md` gives; „Wytwórz” is revealed by a gathered moss.

## Your section of the plan, word for word (from `plan.md`)

### Slice 7 — „Załóż — Toporek” and „Ucisk” at full pockets

- **Goal:** Makes true D-458 and the rewritten „Ucisk” sentence and third paragraph of D-380, with their *Verification*, written before Slice 1.
  - **„Załóż — {rzecz}”** of an item of a pocket that the data keep piece by piece (today the toporek alone) puts no piece on while some pocket holds a piece of that item (row 18):
    - it is refused „już założone: {rzecz}”, also with every pocket taken;
    - „kieszenie pełne” stands only where no pocket holds the item and none is empty;
    - „brakuje 1 × {rzecz}” stands where a pocket is empty and the backpack holds none;
    - the program goes on to the next rule (D-23);
    - a counted item of a pocket, the bandage and the poultice, still fills the pockets one by one.
  - **„Ucisk — {rzecz}” in combat** (row 17):
    - where no pocket is empty or holds its item and the item lies in the backpack, it is not carried out and is refused „kieszenie pełne”;
    - where the item is not in the backpack either, „brakuje 1 × {rzecz}”;
    - „zdrowie pełne” stands before both.
  - **The screen Postać** keeps putting a second toporek from the chest into another pocket (`putOnPiece` in `src/browser/sim/gear.ts` unchanged).
  - **Tests:**
    - the four tests that quote the third paragraph of D-380 (`tests/sim/gear-wear.test.mjs` and `tests/sim/gear-combat-wear.test.mjs`) quote it as it stands and hold the new cases, the table of reasons among them;
    - the case of `tests/sim/pressure.test.mjs` that read „a bandage in a pocket or in the backpack is enough” reads the bandage of the backpack as enough only with an empty pocket;
    - any test that quotes a sentence of D-458 or D-380 the entries rewrote quotes it as it stands.
  - **Walk:** the running product shows the reasons at the rules; this slice walks through them.
  - **Places the foundation step left:** the comment of `src/browser/sim/program.ts` (about lines 486-487) states the order of the refusals of „Załóż” as it was before D-458 and D-380 gained the refusal of a pocket item kept piece by piece.
  - **Places a slice left:** the case of `tests/sim/gear-wear.test.mjs` on the targets of „Załóż” (the items whose row names a place of the gear) fails since slice 3 gave the data the toporek; it holds the toporek, the cause being the row of the data.
- **Change:** `src/browser/sim/program.ts` · `tests/sim/gear-wear.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/pressure.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:30-30` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:95-123` Questions to settle · `docs/task-cycles/pierwsze-narzedzie/task.md:146-146` Context · `docs/task-cycles/pierwsze-narzedzie/task.md:202-203` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:216-217` Settlements to record ·
  `foundations/decisions.md:8847-8869` D-380 · `foundations/decisions.md:13529-13543` D-458 · `foundations/decisions.md:7177-7235` D-144 · `foundations/decisions.md:13516-13528` D-457 · `foundations/decisions.md:13544-13558` D-459 · `foundations/decisions.md:13488-13500` D-455 · `foundations/decisions.md:8532-8587` D-23 · `foundations/decisions.md:10812-10856` D-310 · `foundations/decisions.md:13760-13772` D-474 ·
  `foundations/invariants.md:1228-1237` rule-state-from-pick · `foundations/invariants.md:364-374` program-closed-lists ·
  `src/browser/sim/gear.ts:180-260` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases first in `tests/sim/gear-wear.test.mjs` and `tests/sim/pressure.test.mjs`, then `npm test -- tests/sim/gear-wear.test.mjs` · `npm test -- tests/sim/gear-combat-wear.test.mjs` · `npm test -- tests/sim/pressure.test.mjs` · `npm test -- tests/sim/gear-acts.test.mjs` · `npm test -- tests/sim/gear-combat.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · D-458 · D-380

Rows of the task's *Settlements to record* that the section above names:
- row 17 — „Ucisk — {rzecz}” w walce, gdy żadna kieszeń nie jest pusta ani nie trzyma jego rzeczy, a rzecz leży w plecaku, się nie wykonuje i odmawia „kieszenie pełne”; gdy rzeczy nie ma także w plecaku — „brakuje 1 × {rzecz}”; „zdrowie pełne” stoi przed oboma, a program bierze następną regułę.
- row 18 — „Załóż — Toporek” nie wkłada toporka, gdy któraś kieszeń już go trzyma: odmawia wtedy „już założone: toporek”, także przy wszystkich kieszeniach zajętych, a program idzie do następnej reguły; „kieszenie pełne” mówi tylko wtedy, gdy żadna kieszeń toporka nie trzyma i żadna nie jest pusta, a „brakuje 1 × toporek”, gdy kieszeń jest pusta, a toporka nie ma w plecaku. Odmowa dotyczy każdego przedmiotu kieszeni, który dane gry trzymają egzemplarzami (znacznik „egzemplarzami” z zadania 10) — dziś samego toporka — więc zdania D-458 i D-380 mówią ją ogólnie, „już założone: {rzecz}”; opatrunek i okład, które dane liczą w sztukach, dalej wypełniają kieszenie jeden po drugim. Odmowa dotyczy samej czynności „Załóż”: na ekranie Postać gracz może włożyć drugi toporek ze skrzynki do innej kieszeni.

## The plan's *Choices* your section names, word for word

none

## Read, with the current ranges

Where a range below differs from the one in the section above, the range below holds. A file marked whole is read whole.

- `guidelines/coding.md` — whole
- `guidelines/coding-simulation-module.md` — whole
- `guidelines/testing.md` — whole
- `src/browser/AGENTS.md` — whole
- `foundations/decisions.md:8856-8877` D-380
- `foundations/decisions.md:13549-13566` D-458
- `foundations/decisions.md:7181-7238` D-144
- `foundations/decisions.md:13532-13547` D-457
- `foundations/decisions.md:13568-13581` D-459
- `foundations/decisions.md:13500-13511` D-455
- `foundations/decisions.md:8541-8595` D-23
- `foundations/decisions.md:10821-10864` D-310
- `foundations/decisions.md:13791-13802` D-474
- `foundations/invariants.md:1228-1236` rule-state-from-pick
- `foundations/invariants.md:364-373` program-closed-lists
- `src/browser/sim/gear.ts:180-260`
- `.claude/skills/loop2-play/SKILL.md` — whole

## Passages of the task, word for word (from `task.md`)

### `task.md:30-30` To do

4. Toporek pasuje do kieszeni pasa (D-456: dane przedmiotu mówią, do którego miejsca pasuje) i nie jest bronią: nie jest celem „Uderz — {rzecz}”, a cios, broń w ręce głównej i tarcza w drugiej ręce zostają bez zmiany (pytanie 2, punkt 3). „Zbierz — Patyk” bierze egzemplarz toporka z kieszeni (D-451). „Załóż — Toporek” wkłada toporek do pierwszej pustej kieszeni tylko wtedy, gdy żadna kieszeń toporka nie trzyma; gdy któraś trzyma, odmawia „już założone: toporek”, tak jak dziś przy miejscu jednej sztuki, także wtedy, gdy wszystkie kieszenie są zajęte, a program idzie do następnej reguły (D-23). „Kieszenie pełne” mówi tylko wtedy, gdy żadna kieszeń toporka nie trzyma i żadna nie jest pusta, a „brakuje 1 × toporek”, gdy kieszeń jest pusta, a toporka nie ma w plecaku. Reguła „Zawsze → Załóż — Toporek” trzyma więc w kieszeniach najwyżej jeden toporek, a zapas czeka w plecaku i wraca do kieszeni tą samą regułą, gdy toporek pęknie (pytania 6.1 i 8; *Settlements to record*, wiersz 18). Odmowa nie dotyczy rzeczy, które dane gry liczą w sztukach: „Załóż — Opatrunek” i „Załóż” okładu z zadania 11 dalej wypełniają kieszenie jedną po drugiej (D-459, *Verification*). Odmowę wskazuje znacznik „egzemplarzami” z zadania 10: dotyczy każdego przedmiotu kieszeni, którego sztuki mają własne liczby — dziś samego toporka — więc zdania D-458 i D-380 mówią ją ogólnie, „już założone: {rzecz}”, i następny taki przedmiot kieszeni dostaje ją z samych danych (pytanie 9). Na ekranie Postać gracz dalej może przed przejściem włożyć drugi toporek do innej kieszeni: ekran wkłada rzecz ze skrzynki osobną drogą, która odmów „Załóż” nie zna (fakt z kodu na 71cb1f1c: `putOnPiece` w `src/browser/sim/gear.ts`), i tak zostaje. Ten drugi toporek bierze się ze skrzynki, a toporek zrobiony w przejściu trafia do skrzynki tylko z listy „Wynieś” planu wyprawy przy domknięciu przejścia, gdy skrzynka ma wolne miejsce (D-179; fakty z kodu na 71cb1f1c: `putOnPiece` odmawia, gdy skrzynka nie ma sztuki, a „Wytwórz” kładzie wytworzoną sztukę do plecaka, `src/browser/sim/run.ts`). Gdy kieszenie trzymają kilka toporków, zbieranie bierze toporek z kieszeni najbliżej początku, która toporek trzyma, w kolejności kieszeni, w jakiej „Załóż” je wypełnia (D-458: „into the first empty pocket”), także wtedy, gdy gracz włożył nowy toporek do kieszeni bliżej początku niż kieszeń starszego; pozostałe czekają i działają same, gdy pierwszy pęknie (pytanie 2, punkt 3.1; pytanie 7).

### `task.md:95-123` Questions to settle

- Pytanie 6. Co robi „Ucisk — Opatrunek” w walce, gdy żadna z trzech kieszeni nie jest pusta ani nie trzyma opatrunku (na przykład trzyma toporki), a opatrunki leżą w plecaku?
  - Answer: b — „Ucisk” bierze opatrunek z kieszeni, a z plecaka tylko przez pustą kieszeń, jak mówi D-144 (trzeci akapit i *Verification*), więc przy kieszeniach pełnych bez opatrunku się nie wykonuje; gdy opatrunek leży w plecaku, odmawia prawdziwym powodem „kieszenie pełne”, tak jak „Załóż” przy pełnych kieszeniach, a gdy opatrunku nie ma także w plecaku — „brakuje 1 × opatrunek”, bo brakuje go wszędzie; program bierze następną regułę. Tak D-380 odrzucił powód o samej ręce dla ciosu („„brak w ręku: patyk” […] speaks only of the hand, though the stick is lacking in the backpack as well”). Działa tak samo dla każdej rzeczy kieszeni, okładu z zadania 11 też. „Zdrowie pełne” stoi przed oboma powodami, jak D-380 stawia je dziś przed „brakuje …” — tę kolejność przeniósł refiner z D-380, bo pytanie 6 jej nie pokazało; pokazaną jako nowość 2 listy z tury 28 rozmowy przyjął Mariusz przez doradcę dnia, 2026-11-30: „Nowości 1–5 przyjmuję bez skreśleń.” (tura 31). Droga, którą Mariusz przyjął dla opatrunku w zadaniu 6, zostaje bez zmiany. Przyjęte z kosztem, który podało pytanie: zdanie w D-380 z tym wyjątkiem i zmiana jego testu (dziś „a bandage in a pocket or in the backpack enough”); jedna gałąź w odmowie walki (`combatRefusal` w `src/browser/sim/program.ts`) i test; leczenie w walce przy pełnych kieszeniach bez opatrunku przepada, a dokładnej reguły, która zostawia jedną kieszeń wolną, gracz nie napisze („Puste — Kieszeń” działa przy każdej pustej kieszeni, D-459; „Zapas poniżej” nie liczy wyposażenia, D-455); cofnięcie tanie. Odchodzi od kolejności „Załóż”, u którego powód o kieszeniach stoi przed brakiem zawsze. Powód Mariusza: „przy jednym toporku pełne kieszenie robi już gracz sam, rzeczami, które sam tam włożył” (pytanie 6.1).
  - Not chosen:
    - a) jak kod dziś: „Ucisk” odmawia „brakuje 1 × opatrunek”, choć opatrunki są w plecaku — koszt: zdanie w D-380, że plecak liczy się do braku tylko wtedy, gdy któraś kieszeń jest pusta, i zawężenie jego testu; postać traci leczenie w walce, a gracz widzi powód o braku; cofnięcie tanie.
    - c) „Ucisk” zamienia: kładzie rzecz z pierwszej kieszeni do plecaka i bierze w jej miejsce opatrunek, w tej samej turze — koszt: zmiana D-144, D-457, D-380 i D-340 (nowy wpis kroniki), a gdy zamianę dostaje też „Załóż”, także D-458; reguła, którą kieszeń opróżnić; toporek wraca do kieszeni dopiero regułą po walce; leczenie nie przepada; cofnięcie średnie.
    - d) „Ucisk” bierze opatrunek z plecaka wprost, gdy żadna kieszeń go nie da — koszt: zmiana trzeciego akapitu D-144 i jego testu, „the backpack that refills a pocket” w D-380 staje się „the backpack”, zdanie wyjaśnienia w D-455 (że znaczenia wpisu nie zmienia, oceniał refiner, nie źródło); leczenie nie przepada; dokłada do drogi z zadania 6 przypadek, w którym „Ucisk” bierze opatrunek z plecaka, nie z kieszeni; cofnięcie tanie. To była rekomendacja pytania.
  - Source: Mariusz przez doradcę dnia, 2026-11-30, odpowiedź na pakiet rundy w rozmowie `.runs/project-refinement/pierwsze-narzedzie.md` (tura 25; numeracja pakietu: 1 = pytanie 6, 1.1 = pytanie 6.1, 2 = pytanie 7, 3 = wiersz 16): „1: b — prawdziwy powód kieszenie pełne, bez zmiany drogi z zadania 6; przy jednym toporku pełne kieszenie robi już gracz sam, rzeczami, które sam tam włożył.”; pytanie z drogami, kosztami i rekomendacją: tamże, tura 22, Q6. Że „Ucisk” bierze opatrunek z plecaka tylko przez pustą kieszeń — cytat z dokumentu: `foundations/decisions.md` przy 71cb1f1c (sha256 d200a20685e0), D-144, trzeci akapit: „an empty pocket taking a piece from the backpack (D-457)”, *Verification*: „with none in a pocket taking one from the backpack through the first empty pocket in the same turn”. Kolejność „zdrowie pełne” przed powodem o kieszeniach: D-380, drugi akapit: „„Ucisk — {rzecz}” is refused with the same words and in the same order as „Opatrz — {rzecz}”, „zdrowie pełne” before „brakuje {ile} × {rzecz}””, i fakt z kodu na 71cb1f1c: `combatRefusal` w `src/browser/sim/program.ts` sprawdza pełne zdrowie przed sztuką. Przyjęcie tej kolejności: Mariusz przez doradcę dnia, 2026-11-30, rozmowa tamże (tura 31; nowość 2 listy z tury 28): „Nowości 1–5 przyjmuję bez skreśleń.”
- Pytanie 6.1. Czy to, co wyszło przy pytaniu 6, zmienia wybór kieszeni dla toporka (pytanie 2, punkt 3 a)?
  - Answer: a — kieszeń zostaje, ze zmianą spoza pokazanych dróg, słowami Mariusza: „Załóż — Toporek odmawia już założone, gdy toporek stoi już w którejkolwiek kieszeni — tak jak dziś w ręce. W kieszeniach jest wtedy najwyżej jeden toporek z tej reguły, reguła Zawsze → Załóż — Toporek działa jak przy rękach, zapas czeka w plecaku i wraca tą samą regułą po pęknięciu, a dwie kieszenie zostają na opatrunki. To przypomina drogę 2.3.1 c z poprzedniego pakietu, ale bez zakazu: gracz dalej może ręcznie, przed przejściem, włożyć drugi toporek.” To świadoma zmiana jego wcześniejszego wyboru 3.1 a (kilka toporków w kieszeniach z reguły). Co zmiana robi, mówi *To do* 4; zdanie fundamentu — wiersz 18, przyjęty pytaniem 8, z cechą danych z pytania 9. Koszt sprawdzony wobec D-458, D-380 i kodu (rozmowa, tury 26 i 28): nowe zdanie w D-458 z testem; w D-380 przepisane zdanie, które dziś każe przy przedmiocie kieszeni mówić „kieszenie pełne” „in place of „już założone””, a z nim cztery testy, które je cytują (`tests/sim/gear-wear.test.mjs:250` i `:320`, `tests/sim/gear-combat-wear.test.mjs:202` i `:380` na 71cb1f1c), i nowe przypadki w tabeli testu powodów (`tests/sim/gear-wear.test.mjs:249`); jedna gałąź w odmowie „Załóż” (`equipRefusal` w `src/browser/sim/program.ts`) z testem; bez nowej wersji zapisu i bez zmiany ekranu Postać. Zapasowy toporek w plecaku jest rzeczą niesioną, nie wyposażeniem, ale tego losu zmiana nie dokłada: ma go każdy toporek poza kieszeniami przy każdej drodze, która zostawia dwie kieszenie na opatrunki, przy 3.1 a też (*Context*; pytanie 8).
  - Not chosen:
    - a bez zmiany) kieszeń zostaje, a reguła „Zawsze → Załóż — Toporek” wkłada każdy zrobiony toporek do wolnej kieszeni — koszt: na Lesie — mateczniku każdy toporek w kieszeni to jeden opatrunek mniej wniesiony na mapę, a przy drodze a albo b pytania 6 postać z trzema toporkami w kieszeniach nie leczy się w walce opatrunkami z plecaka na żadnej mapie; cofnięcie tanie. To była rekomendacja pytania.
    - b) punkt 3 pytania 2 wraca do refinera z drogami rąk (3 b–d), a z nim odpowiedzi, które od niego zależą — koszt: jeszcze jedna runda pytań; przy rękach toporek zabiera na Lesie — mateczniku miejsce broni albo tarczy w ręce, a napada tam niedźwiedź; cofnięcie tanie.
  - Source: Mariusz przez doradcę dnia, 2026-11-30, rozmowa `.runs/project-refinement/pierwsze-narzedzie.md` (tura 25): „1.1: kieszeń zostaje, ale ze zmianą spoza listy: Załóż — Toporek odmawia już założone, gdy toporek stoi już w którejkolwiek kieszeni — tak jak dziś w ręce. […] Sprawdź to wobec D-458 i D-380 i daj krytykowi; jeśli wychodzi drożej, niż sądzę, pokaż koszt.”; pytanie z drogami: tamże, tura 22, Q6, punkt 6.1; fakt z kodu na 71cb1f1c: `putOnPiece` w `src/browser/sim/gear.ts` (ekran Postać) odmawia tylko, gdy skrzynka nie ma sztuki, gdy rzecz nie pasuje do miejsca i postaci przejścia ręcznego.
- Pytanie 7. Który toporek bierze „Zbierz — Patyk”, gdy kieszenie trzymają kilka, a nowy toporek trafił do kieszeni bliżej początku niż kieszeń starszego — ten z kieszeni bliżej początku czy ten, który trafił do kieszeni wcześniej?
  - Answer: a — kolejność kieszeni: zbieranie bierze toporek z kieszeni najbliżej początku, która toporek trzyma, tak samo jak „pierwszą kieszeń” rozumieją D-458 („into the first empty pocket”) i D-144 („the bandage of the first pocket that holds one”); gracz widzi, który toporek pracuje — ten z pierwszego zajętego toporkiem kafelka kieszeni na ekranie Postać — i może go tam położyć. Po odpowiedzi na pytanie 6.1 kilka toporków w kieszeniach daje tylko ekran Postać, więc pytanie dotyczy toporków włożonych tam ręcznie; z samej reguły „Załóż” odpada. Przyjęte z kosztem, który podało pytanie: nic nowego w stanie gry ani na ekranie; wiersz 6 staje się zdaniem D-23; cofnięcie tanie. Słaby punkt pokazany przy drodze: nowy toporek pracuje przed starszym, częściowo zużytym, więc w kieszeniach mogą zostać dwa częściowo zużyte toporki.
  - Not chosen:
    - b) kolejność przybycia, jak w plecaku i skrzynce po zadaniu 10 — koszt: wyposażenie pamięta, w jakiej kolejności toporki trafiły do kieszeni, co może podnieść wersję zapisu (D-206), i test; zbieranie i „Ucisk” wybierają kieszeń według różnych reguł; kolejność przybycia musi stać przy kafelkach kieszeni na ekranie Postać (warunek z zadania 10, pytanie 6) — zmiana ekranu i reguły styleguide'u „The screen Postać” — inaczej droga podpada pod *Rejected* D-451; cofnięcie tanie przed cyklem, średnie po nim.
  - Source: Mariusz przez doradcę dnia, 2026-11-30, rozmowa `.runs/project-refinement/pierwsze-narzedzie.md` (tura 25): „2: odpada przy tej zmianie (jeśli nie odpada w przypadku ręcznie włożonych dwóch toporków — a, kolejność kieszeni).”; pytanie z drogami: tamże, tura 22, Q7.
- Pytanie 8. Czy zmiana „Załóż — Toporek” z pytania 6.1 wchodzi w brzmieniu wiersza 18?
  - Answer: a — wiersz 18 wchodzi tak, jak stoi, z cechą danych z pytania 9 (*Settlements to record*, wiersz 18; *To do* 4). Przyjęte z kosztem, który podało pytanie: nowe zdanie w D-458, jedno przepisane zdanie w D-380 razem z testami, które je cytują, i jedna gałąź w sprawdzeniu „Załóż” z testem; bez nowej wersji zapisu gry i bez zmiany ekranu Postać. Zapasowy toporek, który leży w plecaku, jest rzeczą niesioną, nie wyposażeniem: zajmuje jedno z 15 miejsc plecaka (D-64), wchodzi ze skrzynki na mapę tylko z listy „Zabierz” planu wyprawy, na Las — matecznik nie wchodzi (pułap wejścia 0), przepada przy „Zakończ”, „Restart” i „Zatrzymaj”, a przy domknięciu wraca do skrzynki tylko z listy „Wynieś”, gdy skrzynka ma miejsce (D-179, D-183); tego losu zmiana nie dokłada — ma go każdy toporek poza kieszeniami przy każdej drodze, która zostawia dwie kieszenie na opatrunki, przy 3.1 a też. Toporek w kieszeni wraca z postacią (D-183), także zapasowy, który reguła „Zawsze → Załóż — Toporek” przeniosła z plecaka do kieszeni po pęknięciu: staje się wyposażeniem i wraca także przy „Zakończ” i „Restart” (D-183: „a piece the map run took from the backpack into the gear included, though it stands on no bring list and counts toward no exit cap”). Przez listę „Wynieś” idzie więc tylko zapas, który do końca przejścia leży w plecaku. Drugi toporek do kieszeni na ekranie Postać bierze się ze skrzynki, więc toporek zrobiony w przejściu i niezałożony najpierw przechodzi przez listę „Wynieś” (D-179); włożony do kieszeni zostaje z postacią za cenę kieszeni na opatrunek. Słaby punkt pokazany przy drodze: gracz, który nie dopisze toporka do listy „Wynieś”, traci przy domknięciu przejścia każdy zapasowy toporek, który do końca leżał w plecaku, a przy „Zakończ” i „Restart” taki zapas zawsze.
  - Not chosen:
    - b) zmiana zostaje, a wiersz 18 Mariusz poprawia — na przykład kolejność powodów albo to, że ekran Postać dalej przyjmuje drugi toporek — koszt: zależny od poprawki, jeszcze jedna tura doprecyzowania; cofnięcie tanie.
    - c) powrót do punktu 3.1 a bez zmiany: reguła „Zawsze → Załóż — Toporek” wkłada każdy zrobiony toporek do wolnej kieszeni — koszt: toporki z reguły zapełniają kieszenie, więc przy odpowiedzi b na pytanie 6 postać z trzema toporkami w kieszeniach nie leczy się w walce opatrunkami z plecaka („kieszenie pełne”), a na Las — matecznik nie wnosi opatrunków; toporki w kieszeniach wracają za to z postacią bez listy „Wynieś”; odpowiedź a na pytanie 7 obejmuje też toporki z reguły; program wzorcowy wraca do tekstu z tury 11; cofnięcie tanie.
  - Source: Mariusz przez doradcę dnia, 2026-11-30, rozmowa `.runs/project-refinement/pierwsze-narzedzie.md` (tura 31; numeracja pokazu: 1 = pytanie 8, 2 = pytanie 9, „Nowości 1–5” = lista z tury 28): „1 a, 2 a. Nowości 1–5 przyjmuję bez skreśleń.”; pytanie z drogami, kosztem, rekomendacją a i słabym punktem: tamże, tura 28, Q8, pokazane z poprawką agenta odpowiedzi z tury 29 (zapas założony regułą wraca z postacią), jak zapisuje tura 30; zdanie D-183: `foundations/decisions.md` przy 71cb1f1c (sha256 d200a20685e0), D-183, pierwszy akapit.
- Pytanie 9. Po jakiej cesze danych odmowa „już założone” w kieszeniach wskazuje toporek — po znaczniku „egzemplarzami” z zadania 10, a więc każdy przedmiot kieszeni, którego sztuki mają własne liczby (dziś sam toporek), czy po własnym znaczniku toporka w danych?
  - Answer: a — po cesze, którą dane już mają: odmowa „już założone” w kieszeniach dotyczy każdego przedmiotu kieszeni, którego sztuki mają własne liczby, czyli w danych znacznika „egzemplarzami” z zadania 10 — dziś samego toporka, bo jest jedynym przedmiotem kieszeni trzymanym egzemplarzami (dokument zadania 11, *To do* 9: okłady zostają liczone w sztukach); zdanie D-458 mówi ją ogólnie, „już założone: {rzecz}”. Przyjęte z kosztem, który podało pytanie: nic ponad wiersz 18; następny taki przedmiot kieszeni dostaje odmowę sam, z danych; cofnięcie tanie. Słaby punkt pokazany przy drodze: a wiąże dwie sprawy — to, że rzecz ma własne liczby, i to, że regułą trafia do kieszeni najwyżej jedna; gdy przyjdzie przedmiot kieszeni z własnymi liczbami, którego gracz chce mieć kilka w kieszeniach z reguły, trzeba będzie zmienić D-458.
  - Not chosen:
    - b) własny znacznik toporka w danych (na przykład „najwyżej jeden w kieszeniach”) — koszt: nowa cecha w danych przedmiotów z testem; zdanie D-458 nazywa ten znacznik; następny przedmiot kieszeni dostaje odmowę tylko wtedy, gdy autor zmiany ustawi mu znacznik; cofnięcie tanie.
  - Source: Mariusz przez doradcę dnia, 2026-11-30, rozmowa `.runs/project-refinement/pierwsze-narzedzie.md` (tura 31): „1 a, 2 a.” (2 = pytanie 9); pytanie z drogami, rekomendacją a i słabym punktem: tamże, tura 28, Q9. Znacznik: dokument zadania 10 (`a task note in the author's backlog`, sha256 93d994ad663ad0f8), pytanie 1, odpowiedź: „Dane gry mają przy każdym rodzaju znacznik „liczony w sztukach” albo „egzemplarzami” […]”, i *Settlements to record*, wiersz 1.

### `task.md:146-146` Context

- Gdy żadna kieszeń nie jest pusta ani nie trzyma opatrunku, a opatrunki leżą w plecaku, „Ucisk — Opatrunek” się nie wykonuje i odmawia „kieszenie pełne”, a program bierze następną regułę; gdy opatrunku nie ma także w plecaku — „brakuje 1 × opatrunek” (pytanie 6, droga b; *Settlements to record*, wiersz 17). Fundament pisano, gdy kieszeń mieściła sam opatrunek: D-144 każe brać opatrunek z kieszeni, a z plecaka tylko przez pustą kieszeń („an empty pocket taking a piece from the backpack (D-457)”; *Verification*: „with none in a pocket taking one from the backpack through the first empty pocket”), a D-380 liczy brak „in the pockets together with the backpack that refills a pocket”, jego *Verification* zaś czyta „a bandage in a pocket or in the backpack enough”; zdanie D-380 z wiersza 17 rozstrzyga ten przypadek. Kod na 71cb1f1c odmawia w nim „brakuje 1 × opatrunek” (`combatPiece` i `combatRefusal` w `src/browser/sim/program.ts`), więc cykl zmienia kod.

### `task.md:202-203` Settlements to record

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|

### `task.md:216-217` Settlements to record

| 17 | „Ucisk — {rzecz}” w walce, gdy żadna kieszeń nie jest pusta ani nie trzyma jego rzeczy, a rzecz leży w plecaku, się nie wykonuje i odmawia „kieszenie pełne”; gdy rzeczy nie ma także w plecaku — „brakuje 1 × {rzecz}”; „zdrowie pełne” stoi przed oboma, a program bierze następną regułę. | sentence of D-380, with its *Verification* (today „a bandage in a pocket or in the backpack enough”) | Pytanie 6 b (Not chosen: a, c, d) — wybór Mariusza; kolejność „zdrowie pełne” przed oboma powodami przeniósł refiner z D-380, drugi akapit („„zdrowie pełne” before „brakuje {ile} × {rzecz}””), przyjęta: Mariusz przez doradcę dnia, 2026-11-30, „Nowości 1–5 przyjmuję bez skreśleń.” (rozmowa, tura 31; nowość 2 z tury 28) | czy „Ucisk” odmawia „brakuje 1 × opatrunek”, choć opatrunki są w plecaku, czy bierze opatrunek z plecaka wprost albo zamienia rzecz kieszeni |
| 18 | „Załóż — Toporek” nie wkłada toporka, gdy któraś kieszeń już go trzyma: odmawia wtedy „już założone: toporek”, także przy wszystkich kieszeniach zajętych, a program idzie do następnej reguły; „kieszenie pełne” mówi tylko wtedy, gdy żadna kieszeń toporka nie trzyma i żadna nie jest pusta, a „brakuje 1 × toporek”, gdy kieszeń jest pusta, a toporka nie ma w plecaku. Odmowa dotyczy każdego przedmiotu kieszeni, który dane gry trzymają egzemplarzami (znacznik „egzemplarzami” z zadania 10) — dziś samego toporka — więc zdania D-458 i D-380 mówią ją ogólnie, „już założone: {rzecz}”; opatrunek i okład, które dane liczą w sztukach, dalej wypełniają kieszenie jeden po drugim. Odmowa dotyczy samej czynności „Załóż”: na ekranie Postać gracz może włożyć drugi toporek ze skrzynki do innej kieszeni. | sentences of D-458 and D-380 (D-380's third paragraph rewritten, with the tests that quote it), each with its *Verification* (a test of each refusal and of the second toporek put on at the screen Postać) | Słowa Mariusza w odpowiedzi na pytanie 6.1 (Not chosen tam), brzmienie i zakres refinera; przyjęte: pytanie 8 a (Not chosen: b, c), cecha danych — pytanie 9 a (Not chosen: b), kolejność „już założone” przed „kieszenie pełne” — nowość 1 z tury 28 rozmowy; Mariusz przez doradcę dnia, 2026-11-30: „1 a, 2 a. Nowości 1–5 przyjmuję bez skreśleń.” (tura 31) | czy odmowa dotyczy też opatrunku, po jakiej cesze danych wskazuje toporek, który powód stoi pierwszy przy kieszeniach pełnych z toporkiem i czy ekran Postać też odmawia drugiego toporka |

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.
