**State: ready** — two items below under *Fix or let through* wait for your answer; neither blocks the merge.

## What you will see

The mage's lantern now has 20 uses instead of 360 minutes. Each finished lighting of a campfire with it takes one use, on a map and at the camp; time takes nothing. After the last use the lantern is gone, and on a map the chronicle says that the lantern broke, as it does for any other tool. A lantern from an older save comes back with all 20 uses, even a half-burnt one.

When you meet the craftsman or the cook on a map, they leave their first tool in the chest: a flint or a lantern. It happens once, and only if the chest has room. Their welcome window mentions it only when the tool arrived, and always says where the next one comes from. Meeting the craftsman now also teaches the flint and both strikings, so a new craftsman can use the flint before making one.

![Welcome window of the craftsman](https://github.com/mariusznazar/screenshots/blob/a304619f5449b587cd248dc24f7fe67a50b290e2/loop2/latarenka-na-uzycia/window-craftsman.png?raw=true)

![Welcome window of the cook](https://github.com/mariusznazar/screenshots/blob/a304619f5449b587cd248dc24f7fe67a50b290e2/loop2/latarenka-na-uzycia/window-cook.png?raw=true)

![The lantern in the chest](https://github.com/mariusznazar/screenshots/blob/a304619f5449b587cd248dc24f7fe67a50b290e2/loop2/latarenka-na-uzycia/chest-lantern.png?raw=true)

### Underneath

The saved game rises to version 42: it now remembers which characters have left a tool. The code that burned the lantern minute by minute is removed.

## For you to decide

### Needed from you

none

### Fix or let through

1. A few screens were not looked at in a browser: the lantern's page among the knowledge entries, a meeting with a full chest, a meeting again after resetting the discoveries, a lighting at the camp, an interrupted lighting, and the chest card on a phone. Automatic tests hold the behaviour behind all of them, but not how they look. If one looks wrong, a player sees it. Looking now costs one browser session and, if something is wrong, a round of fix and review; a task for it costs a later session; letting it through costs nothing today. Undoing any of these choices costs nothing. I recommend letting it through, since each rests on a test; the weak point is that a layout fault on a phone would pass unseen. Do it in this request, make a task of it, or let it through?
   1. Open the game on a phone-sized screen and open the chest; the lantern's card should read "20/20 użyć" without sideways scrolling.
   2. Open the knowledge screen and the lantern's page; it should say it lasts 20 uses.
   3. Fill the chest to its limit, then meet a new character; the window should not mention a tool.
   4. Light a fire with the lantern at the camp; the lantern should lose one use.
2. One run of the simulation, screen and balance tests on this computer lasted about 25 minutes, run two at a time. An agent loses the result of a command after 30 minutes, so a slightly slower run would be lost. How many other test runs went beside it was not counted. A task could be named "loop2: speed up the run of the simulation, screen and balance tests on this computer"; whether it can run more in parallel is not known, so the task would start by measuring that. Making the task costs a later session; letting it through risks a lost result; undoing either costs nothing. I recommend letting it through, since the same tests run in parts on GitHub; the weak point is that agents keep running them here. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. A player who already knows the general "make" action now also gets the branch of tool making when meeting the craftsman, because the flint is a tool and known tools bring that branch. The first gathered stone brought it the same way before. Leaving it out would need an exception to that rule.
4. The line that lists the price of lighting with a lantern now names one use of the lantern after the two sticks. The task did not say so; without it the price would hide the cost.
5. New or rewritten rules you did not see in the task: meeting the craftsman teaches the flint and strikings (written as a rule of its own, because the old one was full); the price line above (also a rule of its own); the tool left has no maker; a tool can now come to the player without being made, only this way; and the examples under two rules about kinds of items were narrowed to what no test holds. (Foundation entries)
6. Checks of the saved game were changed: an old lantern is now expected to come back as new, and the saved-game tests moved to version 42. No check was weakened. The tests that only held the burning of minutes were removed with it. (Technical changes)

## Cost

About 1 hour 26 minutes of working time, of which about 1 hour waiting for commands; about 59.5 million tokens, 97 % of them read from cache: the author and the orchestrator on claude-sonnet-5-6 (49.6 million), the reviewers on claude-opus-5-6 (9.9 million). One round of fix and review after the review of the whole change. Table of stages: @@STAGES@@

## How to merge

Merge with a merge commit, so that the link to the record of the cycle survives. The task of the lantern's follow-up (the cook's first map) waits for this merge for its save version.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — na odpowiedź czekają dwa punkty w części „Zrobić albo przepuścić”; żaden nie blokuje scalenia.

**Co zobaczysz.** Latarenka maga ma 20 użyć zamiast 360 minut. Każde skończone rozpalenie nią ogniska zabiera jedno użycie, na mapie i w obozie; upływ czasu nie zabiera nic. Po ostatnim użyciu latarenka znika, a na mapie kronika mówi „Latarenka pękła”, jak przy innych narzędziach. Latarenka ze starego zapisu wraca z pełnymi 20 użyciami, także nadpalona.

Gdy poznasz na mapie rzemieślnika albo kucharza, zostawiają w skrzynce pierwsze narzędzie: krzesiwo albo latarenkę. Dzieje się to raz i tylko, gdy w skrzynce jest miejsce. Okno powitalne wspomina o tym tylko, gdy narzędzie doszło, a zawsze mówi, skąd wziąć następne. Spotkanie rzemieślnika uczy też krzesiwa i obu „Skrzesaj”, więc nowy rzemieślnik używa krzesiwa, zanim je sam zrobi. Zrzuty obu okien i latarenki w skrzynce są wyżej.

Pod spodem: zapis gry ma wersję 42 i pamięta, które postacie zostawiły narzędzie; kod wypalania minuta po minucie zniknął.

**Do decyzji.**

*Potrzebne od ciebie:* nic.

*Zrobić albo przepuścić:*

1. Nie obejrzałem w przeglądarce kilku miejsc: strony latarenki w Wiedzy, spotkania przy pełnej skrzynce, ponownego spotkania po resecie „Odkryć”, rozpalania w obozie, przerwanego rozpalania i karty w skrzynce na telefonie. Zachowanie trzymają testy, wyglądu nie. Sprawdzenie teraz to jedna sesja przeglądarki i ewentualnie runda poprawki; zadanie to późniejsza sesja; przepuszczenie dziś nic nie kosztuje. Polecam przepuścić, bo wszystko stoi na testach; słaby punkt: usterka układu na telefonie przejdzie niezauważona. Zrobić w tym PR, zrobić z tego zadanie czy przepuścić?
   1. Otwórz grę w rozmiarze telefonu i skrzynkę: karta latarenki mówi „20/20 użyć” i nie przewija się w bok.
   2. Otwórz Wiedzę i stronę latarenki: ma mówić, że wytrzymuje 20 użyć.
   3. Zapełnij skrzynkę i poznaj nową postać: okno nie wspomina o narzędziu.
   4. Rozpal latarenką ognisko w obozie: ubywa jedno użycie.
2. Jeden przebieg testów symulacji, ekranów i balansu na tym komputerze trwał około 25 minut przy dwóch naraz (ile innych przebiegów szło obok, nie liczono). Po 30 minutach agent traci wynik. Zadanie mogłoby się nazywać „loop2: przyspieszyć testy symulacji, ekranów i balansu na tym komputerze”; czy da się puścić więcej równolegle, nie wiadomo. Polecam przepuścić, bo na GitHubie te testy idą w częściach; słaby punkt: agenci dalej puszczają je tutaj. Zrobić z tego zadanie?

*Akceptujesz, scalając* (jeśli któryś punkt nie pasuje, powiedz który):

3. Gracz, który zna czynność „Wytwórz”, dostaje przy spotkaniu rzemieślnika także drzewko wytwarzania narzędzi, bo krzesiwo to narzędzie. Tak samo działał dotąd pierwszy zebrany kamień.
4. Cena rozpalania latarenką wymienia po patykach jedno użycie latarenki. Zadanie o tym nie mówiło, ale bez tego cena ukrywałaby koszt.
5. Nowe albo przepisane reguły, których nie było w zadaniu: spotkanie rzemieślnika uczy krzesiwa i „Skrzesaj” (osobna reguła, bo stara była pełna), cena jak wyżej, zostawione narzędzie nie ma twórcy, narzędzie może przyjść bez wytworzenia tylko tą drogą, a przykłady pod dwiema regułami o rodzajach rzeczy zawężono.
6. Zmieniły się testy zapisu gry: stara latarenka ma wracać jako nowa, a testy przeszły na wersję 42. Żadnego nie osłabiono; testy samego wypalania minut usunięto razem z nim.

**Koszt.** Około 1 h 26 min pracy, z czego około godziny czekania na polecenia; około 59,5 mln tokenów, 97 % z pamięci podręcznej: autor i prowadzący na Sonnecie (49,6 mln), recenzenci na Opusie (9,9 mln). Jedna runda poprawki po przeglądzie.

**Jak scalić.** Zwykłym commitem scalającym, żeby przetrwał link do zapisu cyklu. Mapa kucharza czeka na to scalenie z wersją zapisu.

</details>

## Technical changes

The feature, in `84515fc1f`: the lantern is a tool with 20 uses served from the backpack on the flint's machinery (`src/browser/sim/data/items.ts`, `landing.ts`, `camp-landing.ts`); `burning-pieces.ts`, `lanternMinutes` and the „Latarenka zgasła” event are removed; `first-tools.ts` leaves the tool at the meeting; `carried-team.ts`, `carried-save.ts` and `saved-game.ts` carry and read the save (version 42, new field `toolsLeftBy`); the welcome window filters its sentence by that field. `178dc9314` and `136db5b10` add tests. `0b374c7a8` is the fix of the review: tests of the discovery reset and of the welcome window, the rewrite of D-476, comments and a rename to `lightingToolUsed`. `26d390ef9` is the return step (two pairs of examples). `b2a2f6bca` merges `main`.

## Checks

- **Final gate:** the CI run on the request's last head; its result is written here when it ends. The cycle ran no full gate on this computer.
- Focused checks on the way: build and typecheck passed; the changed tests and the welcome-window tests 857 of 857; `tests/quality` 128 tests passed (on `0b374c7a8`); the foundation check and the instruction check reported 0 errors. The review of the merge ran a build and 292 focused tests, all passed.
- Long check: `node --test --test-concurrency=2 tests/sim tests/view tests/balance`, about 25 minutes, on the code of `84515fc1f` before its tests were updated (26 failures, all on behaviour the task changes); the number of other gate runs beside it was not counted. It was not repeated whole.
- Own-work check: a lantern of an older save held in a loop's backpack comes back new; the added test passes and fails with the renewal switched off.
- Walk in the running game (headless browser, computer width and 360 px for the welcome window): the windows of both characters with and without the sentence, the chest, the breaking of a lantern with one use, the carrying of a version-41 save; all passed. Screenshots are above.
- Not run: `npm test` on this computer; a balance measurement (no map changes).
- Record checks: @@RECORDCHECKS@@

## Foundation entries

- D-1016, rows 1 and 2: a lantern has 20 fixed uses, one for each finished lighting on a map and at the camp; time takes none.
- D-560, row 3: the use leaves with the sticks as the lighting finishes; an interrupted lighting takes neither.
- D-340, row 4: the last use of a lantern reads „Latarenka pękła” in the chronicle.
- D-541, rows 6 and 7: a met figure leaves its first tool in the chest once; with no room it neither arrives nor comes later.
- D-541, the cycle's: the piece left has no maker.
- D-1110, row 8, written as a decision of its own because D-121 stood at its word limit: the meeting of the craftsman brings the flint, both „Skrzesaj” and their tree, also with a full chest.
- D-1019, row 9: the window names the left tool only when it arrived and always says where the next comes from.
- D-1111, the cycle's: the price of „Rozpal latarenką — ognisko” names one use of the lantern after the sticks.
- D-476, the cycle's: besides making, a piece kept piece by piece is given only as the first tool of a met figure. Added pair:
  - complies: the clubs of the game all made by „Wytwórz — tłuk” and no creature or tile giving one
  - violates: a creature that leaves a club as loot in a map of the game
- D-469, the cycle's: examples only. Added pair:
  - complies: „Naostrz” and „Załataj” offering no lantern of the chest
  - violates: „Naostrz” giving a lantern uses back
- Brought into line with the rows: D-71, D-121, D-206, D-344, D-451, D-467, D-471, D-1006, D-1017, D-1020.
- Row 5 (an old lantern comes new, one with uses keeps its wear) is held by `src/browser/sim/carried-team.ts`, with no entry.
- Invariant tests changed: those of `saved-game-reader` (`carried-fields-41` new, `carried-versions` changed) and of `save-version` (the saved-game tests and fixture moved to version 42).

## Minor findings

- From the review of the return step, `foundations/decisions.md`, D-469, *Verification*: "the part it calls unchecked is in fact held by tests that lack its line `decision:`" (`tests/sim/mending.test.mjs`, `tests/sim/actions.test.mjs`, `tests/sim/catalog-loot-weapons.test.mjs`); the statement is older than this change. A reader is sent to compare by hand what the tests already hold.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** an independent task from the author's backlog, frozen at the start: the lantern counts uses, a met character leaves its first tool.
- **Process pin:** `9614d4fd`, not moved.
- **Spec:** none; the task's questions and settlements left no open design choice.
- **Route:** one author without a plan, since the change fits one agent.
- **Plan:** none.
- **Choices:** 3 other choices, in the questions table of the record.
- **Blocking findings left:** none; three blocking and three minor findings of the whole-change review were fixed once and the review of the fix passed.
- **Record:** @@RECORD@@
