# Handoff — executor of slice 21 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `4b55db60`; the head now: `4b55db60bca6af54a451e46e9c66c3a1b0715fd3`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 21 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 21 — Clothing and the shield in the items' data

- **Goal:** The items' data hold six rows kept piece by piece at the end of `ITEM_ROWS` (Choices C5, C6), each with `drawn` for its two numbers (Slice 19 made the shapes): `fiberCap` „czapka z włókna” (`winter-hat`, fits `head`), `fiberTunic` „kaftan z włókna” (`poncho`, fits `torso`) and `fiberLeggings` „nogawice z włókna” (`trousers`, fits `legs`), each made from fibre and revealed by the first gathered fibre; `leatherTunic` „kaftan ze skóry” (`leather-vest`, fits `torso`), made from the wolf's skin and revealed by the first beaten wolf; `furTunic` „kaftan z futra” (`fur-shirt`, fits `torso`), made from the bear's fur and revealed by the first beaten bear — each of the five with `clothing: { insulation, minutes }`, the leather tunic's insulation above the fibre tunic's and the fur tunic's above the leather tunic's; and `hideShield` „tarcza ze skóry” (`tribal-shield`, fits `secondHand`), made from sticks and the wolf's skin, revealed by the first beaten wolf, with `shield: { reduction, blows }`. None carries binding or repair. This makes the rows true to Foundation entries rows 11, 12 and 15. Plural forms and numbers are the slice's first choices (task point 2), listed in its report. The pairs of the trees (Choice C15, Foundation entries row 10): making each of the six grows „Wytwarzanie prostych narzędzi”, so „Sprawne ręce” shortens it. The document of version 16 holds the six keys and, in a slot of the gear and in the chest, a piece of clothing and a piece of the shield (Choice C4); `tests/sim/saved-game-pieces.test.mjs` refuses as `shape` a crafted piece of clothing or of the shield — numbers of another kind, wear at or above its limit, a piece in a slot it does not fit. A new test file holds the gains of the six from their rows (Foundation entries row 9) — each piece of clothing against the body with none, the leather tunic against the fibre one, the fur tunic against the leather one, the shield against a second hand with none — and the drawing of their numbers at the making, and `stryker.config.json` lists it; `tests/invariants/test_content_identifiers.py` writes the six out, `tests/sim/data.test.mjs` holds them where it lists the data and the numbers each kind of piece draws, and `tests/sim/discovery.test.mjs` holds the garments among what the first gathered fibre reveals. This slice makes pass again `tests/invariants/test_icon_credits.py` and `tests/view/icons.test.mjs`, which Slice 20 left failing. Where this slice's rows give every place of the gear an item that fits it, the cases of `tests/sim/gear-condition.test.mjs` that hold the clause of D-459's *Verification* on a place no item of the data fits keep it on data made for the case, so that the clause stays true. The load refuses a piece of clothing whose insulation is above 100, while the draw at the making has no such bound (D-472): every row of clothing this slice adds keeps its interval, the bonus at the highest level of its maker included, within 0 to 100, and a case of `tests/sim/data.test.mjs` holds that.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/skills.ts` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/invariants/test_content_identifiers.py` · `tests/sim/data.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/catalog-wearables.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:30-42` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:46-49` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:86-90` Questions to settle · `.runs/task-cycles/katalog-przedmiotow/task.md:138-145` Questions to settle · Foundation entries, row 9 · Foundation entries, row 10 · Foundation entries, row 11 · Foundation entries, row 12 · Foundation entries, row 15 · `foundations/decisions.md:13401-13514` Items kept piece by piece · `foundations/decisions.md:7957-8027` D-121 · `foundations/decisions.md:13270-13297` D-456, D-457 · `foundations/decisions.md:13313-13327` D-459 · `foundations/invariants.md:236-247` content-identifiers · `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:618-627` mutation-test-selection · `foundations/glossary.md:338-342` gear · `foundations/part_map.md:34-65` simulation · `tests/sim/saved-game.test.mjs:1735-1860`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/catalog-wearables.test.mjs` (written first) · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/gear-condition.test.mjs` · `npm test -- tests/sim/gear-acts.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/invariants/test_icon_credits.py` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 20

Rows of the task's *Settlements to record* that the section above names:
- row 9 — „Szybki posiłek” i „Szybka ręka” działają na każdy cel swojej czynności: „Szybki posiłek” na „Zjedz” z każdym jedzeniem, a „Szybka ręka” na „Zapal — ognisko” i na „Zapal” z każdą rzeczą do zapalenia.
- row 10 — Sprawdzenie D-443 oczekuje, że program z poprzedniego zapisu, który ma „Zjedz — jagoda”, „Zasil — ognisko” albo „Zapal — patyk”, zostaje wczytany z tą czynnością przełożoną na czasownik z tym samym przedmiotem jako celem, a „Zjedz — jagoda” nie stoi już wśród dzisiejszych rodzajów czynności, które zachowują swój rodzaj.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 9. What each item of the catalog gives over what the game gave in its role without it: dried berries satiety per piece of the backpack against the berry; mushrooms the minutes of eating against the berry; firewood minutes of burning per piece of the backpack against the stick; the torch minutes of burning and warmth against the stick; the poultice healing against the bandage; the stone knife slower wear against the club; the spear damage against the club; the fang knife its numbers against the stone knife; each piece of clothing slower cooling against the body without it, the leather tunic also against the fibre one and the fur tunic also against the leather one; the shield the damage of a blow against a second hand without it; the numbers themselves free | decision (new) | task point 2 and Q3 (a) — beyond the rows of *Settlements to record*, recorded in this cycle (orchestrator's answer); Choice C19 | Slices 14, 17, 21, 22, 23 (the tests of the gains) |
  - written as: D-478 (new)
| 10. Making and using an item grows the existing tree of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, weapons „Walka bronią jednoręczną”, fuel „Wytwarzanie ogniska”, the making of weapons, tools and clothing „Wytwarzanie prostych narzędzi” — and the catalog brings no new tree | decision (new) | Settlements row 5; Choice C15 | Slices 14, 17, 21 (the pairs of the trees in the data) |
  - written as: D-479 (new)
| 11. D-121 — what reveals each new item, as Choice C6 gives; D-128 — the first beaten attack of a creature among the kinds of revealing event, `{ kind: "beaten"; creature }`, read in the minute the turns resolve, whether or not the backpack had room (Choice C7), and its *Verification* naming it | decision (changed) | task point 3; *Decisions in play* (task 203); Choices C6, C7 | Slices 14, 17, 21 |
  - written as: D-121, D-128
| 12. D-144 — the stone knife, the spear and the fang knife among the weapons, targets of „Uderz”; D-145 — the spear among the targets of „Napraw” and „Odnów”, at the same 10 lost blows as the club; D-456 — where each new item fits (Choice C5) and that the loot, the food, the fuel, the torch and the herbs fit no slot | decision (changed) | task points 6 and 7; *Decisions in play* (D-456, task 219); Choice C5 | Slices 17, 21 |
  - written as: D-144, D-145, D-456
| 15. D-469 — clothing and shields are pieces with numbers of their own, and loot, food, fuel and poultices are counted; its *Verification* no longer saying the club alone is kept piece by piece, and naming the numbers each kind of piece carries (Choice C10) | decision (changed) | Settlements row 4; Choice C10 | Slices 17, 19, 21 |
  - written as: D-469

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:30-42` To do

1. Do gry wchodzą nowe przedmioty katalogu (pytanie Q1, droga c ze zmianą łupu), każdy z tym, skąd gracz go bierze, czym go używa w programie i jak go zużywa:
   - jedzenie: suszone jagody — wytwarzane z 3 jagód, sycą jak 3 jagody, a zajmują 1 miejsce w plecaku; grzyby — zbierane, sycą mniej, je się je krócej;
   - opał: szczapy — wytwarzane z patyków, zasilają ognisko dłużej za 1 miejsce w plecaku;
   - rzecz do zapalenia: pochodnia — z patyka i włókna, pali się i grzeje dłużej niż patyk;
   - leczenie: zioła — zbierane, materiał okładu, same nie leczą (jak mech przy opatrunku, D-121); okład z ziół — leczy więcej niż opatrunek, dłużej się go robi, pasuje do kieszeni, więc jest celem „Ucisk” tak jak opatrunek (D-456, D-144);
   - broń do ręki głównej: kamienny nóż — słabszy od tłuka, wolniej się zużywa; włócznia — z patyka, kamienia i sznura, mocniejsza od tłuka, szybciej się zużywa; nóż z kła — wytwarzany przepisem z kła;
   - odzież: czapka, kaftan i nogawice z włókna — na głowę, tułów i nogi, postać w nich wolniej się wychładza; kaftan ze skóry — cieplejszy niż kaftan z włókna; kaftan z futra — z futra, najcieplejszy z odzieży na tułów (pytanie Q10, część 2);
   - osłona: tarcza ze skóry — z patyków i skóry wilka, do drugiej ręki, mniejsze obrażenia od ciosu stworzenia, np. wilka; kory w grze nie ma (pytanie Q10, część 1);
   - łup z walki: skóra i kieł z pobitego wilka, futro z pobitego niedźwiedzia; skóra jest materiałem kaftana ze skóry i tarczy, kieł — noża z kła, futro — kaftana z futra.

   Jedzenie, opał, pochodnia i zioła nie pasują do żadnego miejsca wyposażenia (D-456: „An item whose data name no place fits no slot.”).
2. Liczby każdego nowego przedmiotu — sytość, minuty palenia i ciepło, leczenie, obrażenia, wytrzymałość (u odzieży w minutach noszenia, u tarczy w przyjętych ciosach, punkt 7), przepisy z minutami — ustala cykl jako wstępne, tak że skutek każdego przedmiotu jest zyskiem wobec tego, co gra dawała bez niego (pytanie Q3); testy symulacji sprawdzają ten skutek, a opis prośby o scalenie wypisuje przy każdym przedmiocie, co daje i co kosztuje. Zysk mierzy się cechą, którą nazywa linia przedmiotu w punkcie 1, wobec tego, co gra dawała w tej roli bez niego: suszone jagody — sytość na miejsce w plecaku wobec jagody; grzyby — czas jedzenia wobec jagody („je się je krócej”); szczapy — minuty palenia na miejsce w plecaku wobec patyka; pochodnia — minuty palenia i ciepło wobec patyka; okład — leczenie wobec opatrunku; kamienny nóż — wolniejsze zużycie wobec tłuka; włócznia — obrażenia wobec tłuka; nóż z kła — liczby wobec kamiennego noża; odzież — wolniejsze wychładzanie wobec ciała bez niej, kaftan ze skóry także wobec kaftana z włókna, a kaftan z futra także wobec kaftana ze skóry; tarcza — obrażenia od ciosu wobec ręki bez tarczy. Jak sumują się kawałki odzieży i czy tarcza zdejmuje stałą liczbę, czy część ciosu, to liczby tego punktu. Próg naprawy włóczni nie jest liczbą tego punktu: włócznia ma ten sam próg co tłuk, 10 straconych ciosów (punkt 6).
3. Każdy nowy przedmiot ma wiersz w danych przedmiotów z nazwą, odmianą nazwy, ikoną i tytułem ikony (D-444), ikonę z game-icons.net w `assets/icons/` z wpisem w sekcji podziękowań (D-27) i zdarzenie, które odsłania go graczowi, w danych obok przedmiotu (D-128). Trzy formy nazwy (mianownik, 2–4, 5 i więcej) wybiera cykl w ramach D-444, np. „suszona jagoda”, a opis prośby o scalenie je wypisuje. Przedmiot zbierany odsłania odsłonięty kafelek, na którym leży; przedmiot wytwarzany — jeden z rodzajów zdarzenia, które symulacja już obsługuje, np. pierwsza zebrana sztuka składnika albo pierwsza wytworzona sztuka przedmiotu (D-128), więc wystarcza zmiana danych. Skóry, kła i futra nie odsłania żaden obsługiwany rodzaj — `gathered` zachodzi tylko po „Zbierz” i „Obchód”, a `attacked` na początku napaści (`src/browser/sim/understanding.ts`, `src/browser/sim/run.ts`) — więc łup dostaje rodzaj zdarzenia odsłaniającego, którego symulacja dziś nie obsługuje, dopisany w kodzie; jaki, wybiera cykl.

### `.runs/task-cycles/katalog-przedmiotow/task.md:46-49` To do

7. Odzież i tarcza pasują do swoich miejsc wyposażenia — czapka do „Głowa”, kaftany do „Tułów”, nogawice do „Nogi”, tarcza do „Druga ręka” (D-456) — a noszone działają: odzież spowalnia wychładzanie ciała (zmiana D-58), tarcza zmniejsza obrażenia od ciosu stworzenia (zmiana D-144), a ekran Postać mówi, co daje każda z nich (pytanie Q1, droga b: „a ekran Postać mówi, co daje”). To, co daje rzecz noszona, jest liczbą jej sztuki, więc ekran Postać podaje je tam, gdzie zadanie 10 stawia liczby sztuki — w jej komórce wyboru miejsca i nad wyborem zajętego miejsca (zadanie 10, `.runs/project-refinement/przedmioty-jako-egzemplarze.md` Q7 b; *Context*) — nie na kafelku miejsca (styleguide, reguła „The screen Postać”: „nazwy przedmiotu ani liczby na nim nie ma”). Odzież (czapka, kaftany, nogawice) zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie; każda pęka po liczbie z danych (punkt 2) i znika z miejsca wyposażenia, a licznik trwa z przejścia na przejście, jak u broni, i jest liczbą sztuki (pytanie Q7). Zużycie odzieży i tarczy gracz widzi tylko na ekranie Postać: na kafelku jej miejsca, tak jak zadanie 9 stawia zużycie broni na kafelku ręki, i w liczbach nad wyborem zajętego miejsca; wiersz wyposażenia na ekranie przejścia zostaje przy ręce i kieszeniach (pytanie Q11). Dokładne brzmienie zużycia na kafelku wybiera cykl według styleguide'u, tak jak zadanie 9 przy broni, a reguła „The screen Postać” styleguide'u dostaje kafelki Głowa, Tułów, Nogi i Druga ręka ze zużyciem tak, jak zadanie 9 daje je kafelkowi ręki. Objaśnienie komórki temperatury w wierszu ciała podaje spadek temperatury postaci w odzieży, którą nosi (D-450: „how fast the value changes”), a minuty bez ognia na karcie mapy zostają liczone dla ciała bez ciepła (D-333). Tarcza działa na cios każdego stworzenia; obrażenia, które zdejmuje tarcza, nie dają wprawy „Unik przed ciosem” — tę daje tylko unik, który sam zdejmuje obrażenia (D-193: „a dodge has its effect when it removes some damage”).
8. Pobita napaść zostawia łup, który przychodzi sam, przy pobiciu, bez nowej czynności (pytanie Q1), i trafia do plecaka: z każdego pobitego wilka 1 skóra i 1 kieł, z pobitego niedźwiedzia 1 futro, zawsze; czego plecak nie zmieści (D-64), przepada, tak jak przepada to, czego nie zmieści skrzynka (D-460); kronika podaje łup i to, co przepadło, własnym wpisem, tak jak podaje uzupełnienie pustej ręki (D-340) (pytanie Q8). Słowa tego wpisu wybiera cykl wzorem wpisu uzupełnienia z D-340 — bez nazwy wykonawcy — a opis prośby o scalenie je cytuje. Programy wzorcowe łupu nie przerabiają, więc gdy pomiar z punktu 11 pokaże mapę, która przez łup przestaje się rozwiązywać, żadna liczba łupu tego nie naprawi: cykl zmienia wtedy wolne liczby mapy, najpierw watahy, a gdy to nie wystarcza, zatrzymuje się i pyta Mariusza (pytania Q8 i Q6).
9. Dane gry trzymają sztuka po sztuce, z własnymi liczbami z wytwórcy i z losu, jak tłuk po zadaniu 10, kamienny nóż, włócznię, nóż z kła, odzież i tarczę; liczone w sztukach zostają łup (skóra, kieł, futro), jedzenie, opał, pochodnia, zioła i okłady (pytania Q5 i P Q1; plan, wiersz 10: „patyki, jagody i podobne zostają liczone w sztukach”).
10. Wytwarzanie i używanie nowych przedmiotów rozwija istniejące drzewa według pokrewieństwa, bez nowego drzewa: jedzenie „Jedzenie”, leczenie „Opatrywanie małych ran”, broń „Walka bronią jednoręczną”, opał „Wytwarzanie ogniska”, a wytwarzanie broni, narzędzi i odzieży drzewo „Wytwarzanie prostych narzędzi” z zadania 9; nowa rzecz tego drzewa dostaje „Sprawne ręce” tym samym wierszem danych drzewa, który sprawia, że jej wytwarzanie je rozwija (pytania Q4 i K Q3). Według tego samego pokrewieństwa wytwarzanie tarczy rozwija „Wytwarzanie prostych narzędzi”, a wytwarzanie pochodni — „Wytwarzanie ogniska”, jak opał; zapalenie pochodni rozwija „Rzucanie czaru Płomyk”, a zbieranie grzybów i ziół — „Zbieranie małych przedmiotów”, bo oba drzewa rozwija dziś czynność bez względu na przedmiot (`src/browser/sim/data/skills.ts`, `grownBy`: `{ action: "lightItem" }`, `{ action: "gather" }`, `{ action: "patrol" }`).

### `.runs/task-cycles/katalog-przedmiotow/task.md:86-90` Questions to settle

- Q5. Czy odzież i osłony, jeśli wejdą do katalogu, są sztukami z własnymi liczbami jak broń, czy liczy się je w sztukach jak patyki?
  - Answer: droga a — sztuki z własnymi liczbami, jak broń; łup, z którego się wytwarza (skóry, futro), jedzenie, paliwo i okłady liczone w sztukach; kieł jest po zmianie Mariusza w pytaniu Q1 materiałem liczonym w sztukach, a nóż z kła — bronią, więc sztuką. Koszt, który pytanie podało: „każda rzecz noszona to sztuka w zapisie gry i w skrzynce, a zadanie 10 ustala, które jej liczby się różnią”; koszt cofnięcia średni.
  - Not chosen:
    - b) liczone w sztukach, jak patyki — „dwie czapki są zawsze takie same, wbrew słowom z definicji „już dwa miecze będą dwoma różnymi mieczami””; koszt cofnięcia średni.
  - Source: Mariusz przez doradcę dnia, 2026-11-29, pakiet rundy, część 2, pozycja 21 (`katalog-przedmiotow.md`, tura 17): „21 a”; kieł: pozycja 16, jak przy Q1.

### `.runs/task-cycles/katalog-przedmiotow/task.md:138-145` Questions to settle

- Q10. Z czego jest tarcza, skoro kory nie ma w grze, i do czego służy futro?
  - Answer: część 1 droga a — „Tarcza ze skóry — z patyków i skóry wilka; nazwa się zmienia, kory nie ma.” Koszt, który pytanie podało: „jeden wiersz przepisu. Tarcza jest dopiero po pierwszym pobitym wilku”; słaby punkt: „na Lesie — głębiej, pierwszej mapie z wilkami, gracz nie ma tarczy na pierwsze walki”. Część 2 droga a — „Futro daje przepis: kaftan z futra, najcieplejszy z odzieży na tułów.” Koszt, który pytanie podało: „jeden wiersz przepisu i jego liczby; zrobi go tylko gracz, który pobije niedźwiedzia”; słaby punkt: „Lasu — matecznika dziś żaden program nie rozwiązuje (D-438), więc kaftan z futra zrobi niewielu graczy, dopóki zadanie, które ustawi tę mapę, jej nie otworzy”. Koszt cofnięcia obu mały.
  - Not chosen:
    - część 1 b) kora jako trzeci nowy surowiec zbierany, na tych samych mapach co grzyby i zioła — „wiersz surowca i ikona; każdy nowy surowiec przestawia rozkład kafelków każdego ziarna tych map (`maps.ts`: „Order is part of the layout contract”)”; koszt cofnięcia mały.
    - część 1 c) tarcza plecionka — z patyków i sznura — „jeden wiersz przepisu; jest wcześniej, od pierwszego sznura”, ale „robi z tarczy jeszcze jedną rzecz z patyka i sznura obok tłuka i włóczni”; koszt cofnięcia mały.
    - część 2 b) futro wypada z katalogu: pobity niedźwiedź nie zostawia łupu — „najmniejszy; katalog ma jeden przedmiot mniej”; koszt cofnięcia mały.
    - część 2 c) futro zostaje bez użycia, do późniejszego zadania — „przedmiot, którego gracz nie używa w programie i nie zużywa, wbrew celowi zadania w planie „używa ich w programie i zużywa””; koszt cofnięcia mały.
  - Source: Mariusz przez doradcę dnia, 2026-11-29, drugi pakiet rundy, pozycja 9 (`katalog-przedmiotow.md`, tura 26; treść pozycji: `kamien-i-tluk.md`, tura 27): „9: 1 a, 2 a”.

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- Items kept piece by piece: `foundations/decisions.md:13656-13771`
- D-121: `foundations/decisions.md:8093-8184`
- D-456: `foundations/decisions.md:13485-13499`
- D-457: `foundations/decisions.md:13501-13512`
- D-459: `foundations/decisions.md:13529-13542`
- content-identifiers: `foundations/invariants.md:236-246`
- save-version: `foundations/invariants.md:1048-1056`
- mutation-test-selection: `foundations/invariants.md:618-626`
- gear: `foundations/glossary.md:338-342`
- simulation: `foundations/part_map.md:34-65`
- D-478 (written for row 9): `foundations/decisions.md:13778-13817`
- D-479 (written for row 10): `foundations/decisions.md:7938-7970`
- D-128 (written for row 11): `foundations/decisions.md:8347-8400`
- D-144 (written for row 12): `foundations/decisions.md:7175-7233`
- D-145 (written for row 12): `foundations/decisions.md:7235-7296`
- D-469 (written for row 15): `foundations/decisions.md:13660-13673`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-content-data.md` (whole)
- `tests/sim/saved-game.test.mjs:1735-1860`

## State at the dispatch

- The version of the saved game is 16 and the document of version 16 in `tests/sim/saved-game.test.mjs` is written through a helper `withCatalogItems`, which earlier slices extended with the keys of their items.
- A piece of a kind kept piece by piece carries the numbers its row names since slice 19 (`src/browser/sim/pieces.ts`); the blows of „Mocne wiązanie” go to weapons alone (D-379).
- `tests/sim/combat.test.mjs`, `tests/sim/pressure.test.mjs` and `tests/sim/actions.test.mjs` hold lists that earlier slices left behind; a later slice owns them.
- Where your rows make a *Verification* of the foundation stale (D-121, D-456 among them, whose list of the places of the items the data hold now also misses the weapons and the loot of slice 17), name it under "Other places that state what changed".

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-21/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-21-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
