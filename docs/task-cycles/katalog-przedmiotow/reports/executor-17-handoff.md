# Handoff — executor of slice 17 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `983b2c11`; the head now: `983b2c119b617a10fd05f7b5efd3500c61d0e164`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 17 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 17 — The loot of the wolf and the bear, and three weapons

- **Goal:** The simulation handles a new kind of revealing event (Choice C7, Foundation entries row 11), `{ kind: "beaten"; creature: CreatureId }`: the first beaten attack of that creature, whether or not the backpack has room for its loot, read in the minute the turns of the encounter resolve, in a manual map run as in the others the Understanding of D-249 lets discover. The items' data hold six new rows at the end of `ITEM_ROWS` (Choices C5, C6): `wolfHide` „skóra wilka” (`animal-hide`), `wolfFang` „kieł wilka” (`saber-tooth`), both revealed by the first beaten wolf, and `bearFur` „futro niedźwiedzia” (`paw`), revealed by the first beaten bear — all three counted in pieces, fitting no slot, with no use but the recipes; and three weapons kept piece by piece, each fitting the main hand, a target of „Uderz” by its row alone (task point 6, Foundation entries row 12) with its `drawn` widths and bonuses: `stoneKnife` „kamienny nóż” (`plain-dagger`, revealed by the first gathered stone) — made from stone with no rope, weaker than the club's 12 damage and withstanding more blows than its 20; `spear` „włócznia” (`stone-spear`, revealed by the first gathered stone) — made from 1 stick, 1 stone and 1 rope, stronger than the club and withstanding fewer blows, with the mark of binding and the mark of repair with 1 rope giving back 10 blows, so „Napraw” refuses it under 10 lost blows as it refuses the club; `fangKnife` „nóż z kła” (`bone-knife`, revealed by the first beaten wolf) — made by a recipe from the wolf's fang, better than the stone knife in its numbers; neither knife has binding or repair. Plural forms and numbers are the slice's first choices, listed in its report. The pairs of the trees (Choice C15, Foundation entries row 10): making the three weapons and repairing the spear grow „Wytwarzanie prostych narzędzi”. A test of the data refuses the mark of binding on a kind counted in pieces (Choice C16, task point 13). A new test file holds the revealing at the first beaten wolf and the first beaten bear, in a map run of an earning loop as D-249 gives and never twice, and the gains of the three weapons from their rows against the club and the stone knife (Foundation entries row 9), and `stryker.config.json` lists it. The document of version 16 holds the six new keys (Choice C4), `tests/invariants/test_content_identifiers.py` writes them out, `tests/sim/data.test.mjs` holds them where it lists the data and the kinds kept piece by piece (D-469 as Foundation entries row 15 changed it), and `tests/sim/discovery.test.mjs` holds the new items among what the first gathered stone reveals. This slice makes pass again `tests/invariants/test_icon_credits.py` and `tests/view/icons.test.mjs`, which Slice 16 left failing.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/revelations.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/data/skills.ts` · `tests/sim/saved-game.test.mjs` · `tests/invariants/test_content_identifiers.py` · `tests/sim/data.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/catalog-loot-weapons.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:30-42` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:45-45` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:48-49` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:52-56` To do · Foundation entries, row 9 · Foundation entries, row 10 · Foundation entries, row 11 · Foundation entries, row 12 · Foundation entries, row 15 · `foundations/decisions.md:7957-8027` D-121 · `foundations/decisions.md:8189-8230` D-128 · `foundations/decisions.md:9763-9790` D-249 · `foundations/decisions.md:7148-7250` D-144, D-145 · `foundations/decisions.md:13270-13284` D-456 · `foundations/decisions.md:13405-13419` D-469 · `foundations/invariants.md:236-247` content-identifiers · `foundations/invariants.md:1178-1187` loop-run-knowledge · `foundations/invariants.md:618-627` mutation-test-selection · `foundations/glossary.md:123-128` Understanding · `foundations/glossary.md:168-172` beaten attack · `foundations/part_map.md:34-65` simulation · `tests/sim/saved-game.test.mjs:1699-1850`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/catalog-loot-weapons.test.mjs` (written first) · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/weapon-wear.test.mjs` · `npm test -- tests/sim/pieces.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/loop.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/invariants/test_icon_credits.py` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 16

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

### `.runs/task-cycles/katalog-przedmiotow/task.md:45-45` To do

6. Kamienny nóż, włócznia i nóż z kła są celami czynności „Uderz — {rzecz}”, którą przepisuje zadanie 9, samym wierszem danych (pytanie K Q4), pasują do ręki głównej, zużywają się ciosami jak tłuk, a ich ciosy rozwijają „Walka bronią jednoręczną” (pytanie Q4); włócznia, wiązana sznurem, ma w swoim wierszu znak wiązania, więc dostaje „Mocne wiązanie” (pytanie K Q3). Znak naprawy sznurem ma z nowych broni sama włócznia: jest wiązana sznurem jak tłuk, a jeden sznur kosztuje mniej niż nowa włócznia z patyka, kamienia i sznura — z tego samego powodu zadanie 9 nie daje znaku patykowi; oba noże nie mają wiązania i znaku. Naprawa działa przy włóczni od 10 straconych ciosów, tak jak przy tłuku (Mariusz 2026-11-29: „3 a — włócznia ma ten sam próg 10 straconych ciosów”); „Napraw — Włócznia” odmawia słowami naprawy z zadania 9 (*Context*), z tymi samymi 10 ciosami.

### `.runs/task-cycles/katalog-przedmiotow/task.md:48-49` To do

9. Dane gry trzymają sztuka po sztuce, z własnymi liczbami z wytwórcy i z losu, jak tłuk po zadaniu 10, kamienny nóż, włócznię, nóż z kła, odzież i tarczę; liczone w sztukach zostają łup (skóra, kieł, futro), jedzenie, opał, pochodnia, zioła i okłady (pytania Q5 i P Q1; plan, wiersz 10: „patyki, jagody i podobne zostają liczone w sztukach”).
10. Wytwarzanie i używanie nowych przedmiotów rozwija istniejące drzewa według pokrewieństwa, bez nowego drzewa: jedzenie „Jedzenie”, leczenie „Opatrywanie małych ran”, broń „Walka bronią jednoręczną”, opał „Wytwarzanie ogniska”, a wytwarzanie broni, narzędzi i odzieży drzewo „Wytwarzanie prostych narzędzi” z zadania 9; nowa rzecz tego drzewa dostaje „Sprawne ręce” tym samym wierszem danych drzewa, który sprawia, że jej wytwarzanie je rozwija (pytania Q4 i K Q3). Według tego samego pokrewieństwa wytwarzanie tarczy rozwija „Wytwarzanie prostych narzędzi”, a wytwarzanie pochodni — „Wytwarzanie ogniska”, jak opał; zapalenie pochodni rozwija „Rzucanie czaru Płomyk”, a zbieranie grzybów i ziół — „Zbieranie małych przedmiotów”, bo oba drzewa rozwija dziś czynność bez względu na przedmiot (`src/browser/sim/data/skills.ts`, `grownBy`: `{ action: "lightItem" }`, `{ action: "gather" }`, `{ action: "patrol" }`).

### `.runs/task-cycles/katalog-przedmiotow/task.md:52-56` To do

13. Uwagi z przeglądu poprawki zadania 10 (przedmioty jako egzemplarze; opis prośby o scalenie https://github.com/mariusznazar/loop2/pull/190, *Findings outside the task's scope*), dopisane przez doradcę dnia 2026-11-30:
   - drugi rodzaj trzymany egzemplarzami wchodzi samymi danymi tylko wtedy, gdy jest bronią; rodzaj bez liczby obrażeń wymaga kodu (`src/browser/sim/pieces.ts:45-54`, egzemplarz w zapisie gry czyta dokładnie `damage` i `blows`, `tests/sim/data.test.mjs:927-951`, `pieceWords`, wiersz nad wyborem ręki głównej w `src/browser/view/character-gear.tsx:111-116`);
   - broń liczona w sztukach, którą dane znaczą do wiązania, nie dostaje nic z „Mocnego wiązania” (`src/browser/sim/wear.ts:104-113`, `src/browser/sim/pieces.ts:105`), a żaden test danych nie zabrania takiej pary — dziś znak niesie tylko tłuk, trzymany egzemplarzami; gdy katalog doda broń wiązaną, cykl rozstrzyga, czy liczy się ją egzemplarzami, czy test danych zabrania pary;
   - lista skrzynki w Siedzibie: gdy dojdzie drugi rodzaj trzymany egzemplarzami, cykl rozstrzyga kolejność między rodzajami (dziś rodzaje w kolejności danych, w obrębie rodzaju kolejność przybycia);
   - tabela wytycznych symulacji nie ma wierszy dla `gear.ts`, `wear.ts`, `judging.ts` i `judging-record.ts` — cykl je dopisuje.

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-121: `foundations/decisions.md:8084-8170`
- D-128: `foundations/decisions.md:8333-8381`
- D-249: `foundations/decisions.md:9924-9950`
- D-144: `foundations/decisions.md:7175-7229`
- D-145: `foundations/decisions.md:7231-7289`
- D-456: `foundations/decisions.md:13466-13480`
- D-469: `foundations/decisions.md:13641-13654`
- content-identifiers: `foundations/invariants.md:236-246`
- loop-run-knowledge: `foundations/invariants.md:1178-1186`
- mutation-test-selection: `foundations/invariants.md:618-626`
- Understanding: `foundations/glossary.md:123-128`
- beaten attack: `foundations/glossary.md:168-172`
- simulation: `foundations/part_map.md:34-65`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-simulation-module.md` (whole)
- `guidelines/coding-content-data.md` (whole)
- `tests/sim/saved-game.test.mjs:1699-1850`

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-17/` of the worktree. The rule, word for word:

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

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-17-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
