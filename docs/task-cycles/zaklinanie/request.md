**State: draft** — the full map measurement that must pass before the merge has not run yet; items 1 to 4 also wait for your answer.

## What you will see

A mage can now enchant a piece the craftsman made. The first crafted club, stone knife, spear or fang knife shows the three weapon enchantments („płomyk”, „żar”, „szron”), and the first crafted clothing shows „Zaklnij ciepłem”. With them comes a new skill tree, „Zaklinanie przedmiotów”, with five branches.

An enchantment costs 1 wolf fang, 40 nature energy and 60 minutes, set by a program rule on a map run. It stays with that piece for good and works by itself in any hands: a weapon's flame weakens one blow of the creature, ember sets it on fire, frost takes one of its turns, and warm clothing warms the body for the first hour of a map run. A map that silences spells also silences enchanted things.

The new numbers on the piece, the words of a fight and the note under the temperature show what is enchanted. On a phone, the line that says what the character is doing now ends with „…” after two lines instead of being cut at the top.

![The new tree on Wiedza](https://github.com/mariusznazar/screenshots/blob/b01902cdb2141d33de8742cac711588827f262c8/loop2/zaklinanie/slice7-wiedza-tree.png?raw=true)
![The card of „Zaklnij płomykiem”](https://github.com/mariusznazar/screenshots/blob/b01902cdb2141d33de8742cac711588827f262c8/loop2/zaklinanie/slice7-wiedza-card.png?raw=true)
![A character's gear with enchantments, phone](https://github.com/mariusznazar/screenshots/blob/1a3ca19587763e61c02a37baf2715fae66e02009/loop2/zaklinanie/slice9-gear-phone.png?raw=true)
![Enchanting on a map, computer](https://github.com/mariusznazar/screenshots/blob/5765fce15cde0e840311d11edd6fe9ac7d826234/loop2/zaklinanie/merge-enchanting-computer.png?raw=true)

The line on a phone, before and after:

![before](https://github.com/mariusznazar/screenshots/blob/f273ef5ed57aee59de1d73b73fca039533fbafc1/loop2/zaklinanie/slice20-now-row-flame-before.png?raw=true)
![after](https://github.com/mariusznazar/screenshots/blob/f273ef5ed57aee59de1d73b73fca039533fbafc1/loop2/zaklinanie/slice20-now-row-flame-after.png?raw=true)

### Underneath

The saved game gets a new version, and a game saved before is carried over. This work merges before the task of the non-numeric branches, which now has to bring the two tasks together.

## For you to decide

### Needed from you

none

### Fix or let through

1. The full map measurement has not run. Without it nobody knows whether every map can still be passed with the new numbers, and the game could reach players with a map that is too hard or too easy. Running it in this request costs one long run on this computer, after the session that keeps the order of the day gives the signal; undoing it, nothing. Making a task of it merges unmeasured numbers against the project's own rule; undoing it, a later correction of numbers. Letting it through carries the same risk and leaves no one to check. I recommend running it in this request, since the rules require it before the merge. Its weak point: it waits in a queue behind another task, so the merge waits too. Run it in this request, make a task of it, or let it through? (Checks)
2. One of the two programs that compare a map with and without an enchantment cannot make its enchanted club: the stock gathered before the run lacks bandages and sticks on 10 seeds, and lacked them before this change too. You would read that comparison as „the flame changes nothing” while the flame was never there. Looking into it in this request costs a session and a round of review and may change a reference program, which is then measured again; undoing it, nothing. Making a task of it leaves this one comparison empty in the measurement; undoing it, nothing. Letting it through accepts the same; undoing it, nothing. I recommend a task, since the gap is older than this change. Its weak point: the task asked for this comparison, and it stays unanswered until then. Fix it in this request, make a task of it, or let it through? (Checks)
3. Some cases were never opened on a screen: the line that says a mage does the enchanting for a craftsman, a bought „Żar w broni” or „Szron w broni”, the first clothing crafted, and a game saved before this change; automatic tests cover them. Firefox, Edge and a real phone were not tried either. A player would meet a wrong word or a broken layout there first. Checking it in this request costs a session and a round of review; undoing it, nothing. Making a task of it leaves them unchecked until then; undoing it, nothing. Letting it through accepts that risk; undoing it, a correction. I recommend letting it through, since tests hold the behaviour. Its weak point: tests do not see how a screen looks. Check it in this request, make a task of it, or let it through? (Checks)
   The steps of the check by hand, whose result you write down as a remark:
   1. Load a game saved before this change and see that it opens with its things and known actions.
   2. With a craftsman as the character, open the action of enchanting and read the line under it.
   3. As a mage, craft your first piece of clothing and see that „Zaklnij ciepłem” appears.
   4. Buy the branch of ember or of frost on the character screen and enchant a weapon with it.
   5. Repeat the third step in Firefox, in Edge and on a real phone; no text should lie outside its frame.
4. The review of the whole change did not read all the rules of the game that the change touches: it read the changed sentences of 27 rules, not the whole of each, and 5 of the 565 rules listed. A contradiction with an untouched part of a rule could reach the game unseen. Having a new reviewer read them in this request costs one more review; undoing it, nothing. Making a task of it leaves the gap until the regular review of the rules; undoing it, nothing. Letting it through accepts the gap; undoing it, a correction if something shows. I recommend letting it through, since a second agent compared the changed rules with the code after that review. Its weak point: that comparison also looked mainly at the changed sentences. Read them in this request, make a task of it, or let it through?
5. Three things seen while checking screens are not from this change: at the narrowest phone width the details of a thing in the chest wrap almost word by word; in the window of graphic authors the close button lies over the text; and at the start of a paused map run the line „Potem” once said that no rule fits while a rule was marked as winning (from a state the check composed itself, cause not looked for). A player would meet the first two on a phone or in that window. Make a task of them? (Findings outside the task's scope, 1 to 3)
6. A decision of the game still says in the notes of its checks that there are six spell trees, while the game holds eight. Only someone working on the game would be misled. Make a task of it? (Findings outside the task's scope, 4)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

7. The four enchantments look alike on the map, and like the spell „Otul”: the same movement and the same ribbon of light in the hands. This follows your choice of today that movements may repeat; no new drawing was made.
8. On a phone the line of the running action ends with „…” after two lines, so the end of a long name is hidden; the start stays in sight and a screen reader reads it all. The session that keeps the order of the day chose this over a taller line, which would take room on a small screen.
9. The price of an enchantment stands at the action and also at each thing you can enchant, as it already does for „Odnów”.
10. A test that asked each action for a movement and a thing of its own now lets these four repeat the ones of „Otul”; it stays as strict for every other action.
11. The balance tool's report now names which thing a program wore enchanted, although it named no thing before.
12. The line added to the rules of screens, on how that phone line is cut, was written by the cycle; the other new and changed rules of the game you did not see at the task document are listed below with their meaning.

## Cost

About 10 hours of agents' work on 2026-12-24; 298 million tokens, of them 213 million on Sonnet, 44 million on Haiku and 41 million on Opus. Review rounds: six reviews of single parts, one of the whole change and one of its fix, one of the comparison with the rules, one of the merge and one of its fix. The table of stages stands in the record.

## How to merge

Merge with a merge commit, so that the record stays reachable by the link below. Do not merge before item 1 is settled. The rules of this game have waited for a review through 139 merges since the last one; your list holds the line „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)”, and nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: szkic** — przed scaleniem musi przejść pełny pomiar map, który jeszcze nie ruszył; punkty 1–4 czekają też na Twoją odpowiedź.

## Co zobaczysz

Mag może teraz zakląć rzecz, którą zrobił rzemieślnik. Pierwszy wytworzony tłuk, kamienny nóż, włócznia albo nóż z kła pokazuje trzy zaklęcia broni („płomyk”, „żar”, „szron”), a pierwsze wytworzone ubranie — „Zaklnij ciepłem”. Razem z nimi przychodzi nowe drzewo „Zaklinanie przedmiotów” z pięcioma gałęziami.

Zaklęcie kosztuje 1 kieł wilka, 40 energii natury i 60 minut; mag rzuca je regułą programu na wyprawie. Zostaje przy tym egzemplarzu na zawsze i działa samo w rękach każdej postaci: płomyk w broni osłabia jeden cios stworzenia, żar je podpala, szron zabiera mu turę, a ciepłe ubranie grzeje przez pierwszą godzinę wyprawy. Mapa, która wygasza czary, wygasza też zaklęte rzeczy.

Zaklęcie widać przy liczbach rzeczy, w opisie walki i pod temperaturą. Na telefonie wiersz mówiący, co postać właśnie robi, kończy się po dwóch liniach „…” zamiast być ucięty od góry. (Zdjęcia wyżej.)

### Pod spodem

Zapis gry dostaje nową wersję, a starszy zapis jest przenoszony. To zadanie scala się przed zadaniem o gałęziach nie liczbowych, które teraz musi połączyć obie rzeczy.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Poprawić albo przepuścić

1. Pełny pomiar map nie ruszył. Bez niego nie wiadomo, czy każdą mapę da się nadal przejść z nowymi liczbami; do graczy mogłaby trafić mapa za trudna albo za łatwa. Zrobienie go w tym PR-ze to jeden długi przebieg na tym komputerze, po sygnale sesji pilnującej kolejności dnia; cofnięcie nic nie kosztuje. Osobne zadanie scala niezmierzone liczby wbrew regule projektu; cofnięcie to późniejsza poprawka liczb. Przepuszczenie ma to samo ryzyko i nikt tego potem nie sprawdza. Rekomenduję pomiar w tym PR-ze, bo reguły wymagają go przed scaleniem. Słaby punkt: stoi w kolejce za innym zadaniem, więc scalenie też czeka. Zrobić w tym PR-ze, założyć zadanie czy przepuścić?
2. Jeden z dwóch programów porównujących mapę z zaklęciem i bez nie potrafi zrobić swojego zaklętego tłuka: zapasom zebranym przed wyprawą brakuje na 10 ziarnach opatrunków i patyków, i brakowało ich też przed tą zmianą. Porównanie odczytałbyś jako „płomyk nic nie daje”, choć płomyka tam nie było. Zbadanie tego teraz to sesja i przegląd, może ze zmianą programu wzorcowego i ponownym pomiarem; cofnięcie nic nie kosztuje. Osobne zadanie zostawia to porównanie puste w pomiarze; cofnięcie nic nie kosztuje. Przepuszczenie to samo; cofnięcie nic nie kosztuje. Rekomenduję osobne zadanie, bo luka jest starsza niż ta zmiana. Słaby punkt: zadanie prosiło o to porównanie i do tego czasu nie ma odpowiedzi. Poprawić w tym PR-ze, założyć zadanie czy przepuścić?
3. Kilku przypadków nikt nie otworzył na ekranie: zdania, że zaklęcie za rzemieślnika robi mag, kupionej gałęzi „Żar w broni” albo „Szron w broni”, pierwszego wytworzonego ubrania i zapisu sprzed zmiany; pokrywają je testy automatyczne. Nie sprawdzono też Firefoksa, Edge i prawdziwego telefonu. Gracz pierwszy trafiłby tam na złe słowo albo rozjechany układ. Sprawdzenie w tym PR-ze to sesja i przegląd; cofnięcie nic nie kosztuje. Osobne zadanie zostawia je niesprawdzone do tego czasu; cofnięcie nic nie kosztuje. Przepuszczenie przyjmuje to ryzyko; cofnięcie to poprawka. Rekomenduję przepuścić, bo zachowanie trzymają testy. Słaby punkt: testy nie widzą, jak wygląda ekran. Sprawdzić w tym PR-ze, założyć zadanie czy przepuścić?
   Kroki ręcznego sprawdzenia, wynik zapisz jako uwagę:
   1. Wczytaj zapis sprzed tej zmiany i zobacz, że otwiera się z rzeczami i znanymi czynnościami.
   2. Rzemieślnikiem jako postacią otwórz czynność zaklinania i przeczytaj zdanie pod nią.
   3. Magiem wytwórz pierwsze ubranie i zobacz, że pojawia się „Zaklnij ciepłem”.
   4. Na ekranie postaci kup gałąź żaru albo szronu i zaklnij nią broń.
   5. Powtórz trzeci krok w Firefoksie, w Edge i na prawdziwym telefonie; żaden tekst nie powinien wychodzić poza ramkę.
4. Przegląd całej zmiany nie przeczytał całości reguł gry, których zmiana dotyka: z 27 zmienionych reguł czytał zmienione zdania, a w całości 5 z 565 na liście. Sprzeczność z nietkniętym fragmentem reguły mogłaby przejść niezauważona. Nowy przegląd w tym PR-ze to jeszcze jedna runda; cofnięcie nic nie kosztuje. Osobne zadanie zostawia lukę do regularnego przeglądu reguł; cofnięcie nic nie kosztuje. Przepuszczenie przyjmuje lukę; cofnięcie to poprawka, jeśli coś wyjdzie. Rekomenduję przepuścić, bo po tym przeglądzie drugi agent porównał zmienione reguły z kodem. Słaby punkt: on też patrzył głównie na zmienione zdania. Przeczytać w tym PR-ze, założyć zadanie czy przepuścić?
5. Trzy rzeczy zauważone przy sprawdzaniu ekranów nie pochodzą z tej zmiany: na najwęższym telefonie szczegóły rzeczy w skrzynce łamią się prawie po słowie; w oknie autorów grafiki krzyżyk zamknięcia leży na tekście; a na początku wstrzymanej wyprawy wiersz „Potem” raz mówił, że żadna reguła nie pasuje, choć reguła była oznaczona jako wygrywająca (stan złożony przez samo sprawdzenie, przyczyny nie szukano). Pierwsze dwie gracz zobaczy na telefonie albo w tym oknie. Założyć z nich zadanie?
6. Jedna z decyzji gry nadal mówi w uwagach o sprawdzaniu, że drzew czarów jest sześć, a jest ich osiem. Zmyliłoby to tylko kogoś, kto pracuje nad grą. Założyć zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, powiedz który.

7. Cztery zaklęcia wyglądają na mapie tak samo jak siebie nawzajem i jak czar „Otul”: ten sam ruch i ta sama wstęga światła w rękach. To idzie za Twoim dzisiejszym wyborem, że ruchy mogą się powtarzać; nowego rysunku nie ma.
8. Na telefonie wiersz trwającej czynności kończy się po dwóch liniach „…”, więc koniec długiej nazwy jest ukryty; początek widać, a czytnik ekranu czyta całość. Sesja pilnująca kolejności dnia wybrała to zamiast wyższego wiersza, który zabierałby miejsce na małym ekranie.
9. Cenę zaklęcia widać przy czynności i przy każdej rzeczy do zaklęcia, tak jak już przy „Odnów”.
10. Test, który wymagał od każdej czynności własnego ruchu i rzeczy, pozwala teraz tym czterem powtarzać ruch i rzecz „Otul”; dla pozostałych jest tak samo surowy.
11. Raport narzędzia do balansu wskazuje teraz, którą rzecz program nosił zaklętą, choć wcześniej nie wymieniał żadnej.
12. Zdanie o ucinaniu wiersza na telefonie dopisane do reguł ekranów napisał cykl; pozostałe nowe i zmienione reguły gry, których nie widziałeś w dokumencie zadania, są niżej z jednym zdaniem znaczenia.

## Koszt

Około 10 godzin pracy agentów 2026-12-24; 298 milionów tokenów, z tego 213 milionów Sonnet, 44 miliony Haiku i 41 milionów Opus. Przeglądy: sześć pojedynczych części, przegląd całej zmiany i jego poprawki, porównania z regułami, scalenia i jego poprawki. Tabela etapów jest w zapisie cyklu.

## Jak scalić

Commitem scalającym, żeby zapis cyklu pozostał osiągalny z linku niżej. Nie scalaj przed rozstrzygnięciem punktu 1. Reguły tej gry czekają na przegląd od 139 scaleń od ostatniego; na Twojej liście stoi „Przegląd fundamentu loop2 (skill `the-way-review-foundation`)” i nic w tym PR-ze na niego nie czeka.

</details>

## Technical changes

By group of files, on top of `main` at `7f8cd661`:

- The piece and the saved game: an optional key `enchantment` of a piece and `power` of the character's action in a fight; the saved-game version goes from 29 to 30, with the older document carried (`src/browser/sim/`).
- The rules: a new module `src/browser/sim/enchanting.ts` and data `data/enchanting.ts` (powers, the skill and its five branches), four actions `enchantFlame`, `enchantEmber`, `enchantFrost`, `enchantWarmth`, the event `craftedAny`, the warmth in the body's step, the silence of a map that suppresses enchanting.
- The screens: gear words, the paragraph of a fight, the temperature cell, four icons with credits, the row „Teraz” on a phone (`run-screen.css`, `now-rows.tsx`) and the measure script of `loop2-play`.
- The balance instrument: the key `enchanted` of a reference program, two new programs (`forestLairFlameClub`, `slopeRidgeWarmTunic`), the fang brought by the two clearcut programs.
- Fixes for the whole-change review: five test files added to `stryker.config.json` (it made `npm test` red), and nine Minor findings (db3f8dfc, e4fc7214, d7a70219).
- The merge of `main` (bd0f32aa) and its commits: the four actions show as „Otul” (`movements-doings.ts`, D-720, the invariant `scene-picture-coverage`), D-71 gets the sentences on worn clothing and loot, a comment fixed after review (35c41d83).

## Checks

- Final gate: CI on the last head of this request; its result stands below once it ran.
- Local, on the merged head: build, typecheck, foundation check (0 errors), instruction check (0 errors), `tests/quality` (113 pass); all of `tests/view` and `tests/sim` 6255 of 6256, the one failure (a row label of the drawings page) fixed and the changed files rerun, the whole batch not rerun.
- Not run locally: `npm test` whole (the memory of this computer), `tests/browser` besides `screen-layout`, `tests/balance` as a whole, StrykerJS, the full `progression` measurement (waits for the signal of the day advisor; the rule of `AGENTS.md` requires it before the merge).
- No failing test on the base: the base `6f6a61a5` is a merge whose tree is that of `4b7ae3e8`, green in CI (request 248).
- Own-work checks: each slice wrote one; the walks of slices 7, 9, 10, 11, 12, 13 and 20 and of the merge covered the screens named in the reports; unchecked: the cases of item 3 and `phone-measure.js` on states with other long texts.
- Probe of the stock (item 2): `forestLairFlameClub` and `forestLairClub` on seeds 1-10, incomplete (no bandages, no sticks) with the programs before and after slice 18.
- Removal of merged worktrees of earlier tasks was skipped: in others' worktrees this session only reads.
- Form check: see the last run below. Private paths check: see the last run below.
- Remarks check on the original: exit 0 (37 items, 0 missing). Check of the form of the rounds on the original: exit 0.

## Foundation entries

New: D-790 (enchanting is a mage's skill and the enchantment stays with the piece; `projected`), D-791 (what an enchantment puts into a weapon or clothing and how it acts; rows 1, 5, 7, 10, 11, 18, 19), D-792 (the mage enchants by a rule for 1 fang, 40 energy, 60 minutes taken at the end; rows 2, 3, 9), D-793 (what the four further branches give and cost; row 13), D-794 (the balance instrument enchants the thing a program names; row 8).

Changed: D-470 (numbers of an enchantment come from branches, row 4), D-471 (a piece may carry an enchantment, never drawn by chance; the cycle's), D-58 (enchanted clothing warms, row 12), D-71 (when that warmth acts, the slowing and wear of worn clothing and loot before completion; the cycle's and row 20), D-120 (suppressing maps silence things, row 6), D-121 (crafting reveals the actions, row 14), D-548 (proof of a crafting from a held action, row 21), D-144 (row 7), D-582 (row 11), D-147 (the sentence of a weapon's power; the cycle's), D-380 (order of the reasons; the cycle's), D-306 (targets of „Zaklnij” take no note; the cycle's), D-290 (the four end „Czary”; the cycle's), D-495, D-496, D-497, D-379 (thresholds, tiers and count of the skill, row 13), D-467, D-327 (words of an enchantment and of a silencing map, row 15), D-337, D-509, D-450 (the temperature note, frame and explanation, row 16), D-477 (row 8), D-720 (the four „Zaklnij” share the movement and thing of „Otul”; the cycle's).

Pairs of the entries marked `the cycle's` were kept only until tests held the sentences; the return step left none that a test holds.

Glossary: `enchantment` — the power put into one piece, „zaklęcie”, against a spell a mage casts, „czar” (row 17). Facts: the titles of the icons „Candle flame”, „Flaming arrow”, „Ice spear” and „Sun” on their pages (the cycle's); `icon-credits` rests on them.

Invariant tests changed: `save-version` and `saved-game-reader` (the version moved, lists grew), `former-identifiers`, `program-closed-lists`, `icon-credits`, `scene-picture-coverage` (the test excepts the four, the invariant names D-720). No surface and no *Violated* mark altered.

## Minor findings

- The *Origin* of D-720 names a comment that names neither „Zaklnij” nor „Otul” (the merge review's words: „The comment 8026743059 names neither „Zaklnij” nor „Otul””), `foundations/decisions.md`, D-720.

## Findings outside the task's scope

1. At 360 px the details sheet of the chest wraps the values of its pairs („Skąd”, „Bazowo, bez wprawy i umiejętności”) almost word by word (walk of slice 9; not checked on the base).
2. In the window „Autorzy grafiki” the „✕” stands over the text of the credit scrolling under it, in both layouts (walk of slice 13).
3. At minute 0, paused, „POTEM” read „żadna reguła nie pasuje” while rule 1.2 was marked as winning, in a composed state (walk of slice 10; cause not verified).
4. The *Verification* of D-379 says „six spell trees” where the game holds eight, `foundations/decisions.md` (return step, left uncorrected).

## Course of the cycle

- **Task and sources:** the task „zaklinanie” (loop2), frozen at `task.md` of the record; the split with task 11 in `.runs/project-refinement/`.
- **Process pin:** `.the-way` at 49639a42, not moved.
- **Spec:** none; the task settles the design choices.
- **Route:** planned, 20 slices made one after another; slices 19 and 20 added during the cycle.
- **Plan:** `plan.md` of the record.
- **Choices:** 4 in the questions table (link with the record).
- **Blocking findings left:** none.
- **Record:** added with the next commits.
