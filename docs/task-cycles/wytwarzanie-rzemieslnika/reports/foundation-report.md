# Report — foundation entries of the task wytwarzanie-rzemieslnika

**Status:** done with concerns (the concerns are the choices and the other places below; none blocks a slice).

- Commit: `98144501` "docs: :memo: write the foundation entries of the craftsman's making", on `task/wytwarzanie-rzemieslnika`, not pushed.
- Files: `foundations/decisions.md` and `foundations/invariants.md` (all entries), and the lines `decision:` of 37 test files under `tests/sim/` and `tests/view/`; 39 files, +390 −301. Nothing else of a test changed.
- New decisions: D-560, D-561, D-562, D-563. New invariant: `craftsman-first-maps`, sentence only.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 0, 0 errors |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 1 error: `craftsman-first-maps` reads `test` and no test cites it; slice 36 writes that test |
| `node --check` on each of the 37 test files, Prettier `--check` on them | pass |
| tests of the repository, the full gate | not run, as the handoff says; only comments of tests changed |

Own-work check: every row from 2 to 33 and row 36 is written; D-199, D-416, D-96, D-145 and D-379 stand at 592, 590, 580, 565 and 407 binding words of 600, D-477 at 585. Counts taken again from the entries: 18 trees, 44 − 3 + 4 + 4 + 5 + 3 = 57 branches, 75 rows. „Wytwarzanie prostych narzędzi” stands now in D-563, whose subject is its loss, and in the *Rationale* and *Rejected* of D-495.

## Choices, with the way rejected

1. **D-96:** neither shortened nor stripped of its notice. The two new meanings went into a new decision, D-563, and D-96 holds a pointer that gives the place of the sentence. Moving the whole notice would have changed five further decisions that name D-96 for it, and the quotations of their sentences in tests. The rule that a new sentence may be split off is in `.the-way/task-cycle/skill/foundation_step.md`.
2. **Sentences no test holds yet** carry a pair of examples, quoted below, in place of a clause `tests:` naming a test that does not exist; the return step removes the part a slice's test comes to hold. D-456 is the exception, as row 29 of the plan asks: its *Verification* already names the check of a strike and a shield beside a hatchet in a pocket, so slice 37 has to write it.
3. **D-562** holds „Sprawne ręce” in one sentence for the three trees of making, in place of three times.
4. **D-318:** its title says "the character" too, not only its first sentence.
5. **D-479** keeps from the old entry the *Rejected* ways that still hold.
6. **What was weighed is `unknown`** is written in the *Rejected* of D-290, D-380, D-467 and D-561 for the parts whose source gives no way not chosen.

## Differences from the plan or the task

- Row 36 says *Rationale* of D-387; the words stand in its *Rejected*. They were changed there.
- With the weapons in a tree of their own, „Napraw” enters the Understanding with the first gathered stone, as the club does, and no longer with the first fibre; „Naostrz” and „Załataj” enter with the first fibre. The *Verification* of D-121 says so, so slice 10 changes that test.
- D-379 says the six spell trees, that of „Płomyk” first, stand last of the eighteen skills, from the order of the data in *To do*, point 1.

## Other places that state what changed, not changed here

- `AGENTS.md:19` and `.claude/skills/loop2-balance/SKILL.md:430` (with its copy in `.agents/skills/`) list the decisions whose change needs a full measurement: D-379, D-495, D-496, D-497, D-498. The prices of the craftsman's branches stand in D-562, which the lists lack.
- Comments that name D-379 for „Mocne wiązanie”, now D-562: `src/browser/sim/data/items.ts:154`, `src/browser/sim/skills.ts:142`, `tests/sim/hatchet.test.mjs:4` and `:66`.
- `src/browser/sim/data/items.ts`, the comment "No mark of repair…" at the hatchet: named by the task, *To do*, point 12.
- Titles and comments of tests that name „Wytwarzanie prostych narzędzi” or the places of D-318 stay as they were; the slices of the code change them.

## Reaches, unread material, working copies

- Reaches beyond the dispatch: none. The rest of the plan and `cycle.md` were not opened.
- Unread: the entries of the decisions named as unchanged were read only where a changed entry leans on them.
- Searches with no result: a flint in the foundation before this change; „Naprawa” or „Napraw” in a decision outside the table.
- Working copies: one, `.runs/foundation` (scripts and a copy of the two files of the base). Removed before the return.

## Entries


### D-479

- Foundation entries, row 2. Mark: `projected`
- English: The making of weapons, tools and clothing grows three skills of the craftsman; the rope, the hide carrier and the repair grow one of them.
- Polish: Wytwarzanie broni, narzędzi i ubrań rozwija trzy umiejętności rzemieślnika, a sznur, nosidło i naprawa broni — jedną z nich.
- Added pair of examples, word for word:
    - complies: a craftsman with practice in „Wytwarzanie broni” from a club and none in „Wytwarzanie ubrań”
    - violates: the making of a rope growing a character skill of the mage

### D-438

- Foundation entries, row 3. Mark: `projected (the first sentence of its fourth paragraph; the second sentence and the fifth paragraph are left to task 9)`
- English: A map is measured also with the pieces an archetype met earlier makes from what the maps before gave.
- Polish: Mapę mierzy się także z rzeczami, które poznany wcześniej archetyp zrobi z łupu map przed nią.
- Added pair of examples, word for word:
    - complies: the balance instrument measuring Zbocze — grań with the leather tunic a craftsman met before it makes of the wolf's skins the maps before it gave
    - violates: a map before that of the meeting measured with a thing of the craftsman in its stock

### D-560

- Foundation entries, row 4. Mark: `projected, with row 6`
- English: A character with no nature energy lights fires with a flint from its backpack, by „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}”, which grow „Krzesanie ognia”.
- Polish: Postać bez energii natury rozpala ogień krzesiwem z plecaka czynnościami „Skrzesaj”, które rozwijają „Krzesanie ognia”.
- Added pair of examples, word for word:
    - complies: „Skrzesaj — ognisko” of a craftsman lighting a campfire for two sticks and one use of the flint, both leaving in the game minute it finishes, and growing „Krzesanie ognia”
    - violates: „Skrzesaj — Patyk” taking the stick at its start, so that an attack burns it; a craftsman lighting with „Zapal”; „Skrzesaj” growing „Wytwarzanie narzędzi”

### D-145

- Foundation entries, row 5. Mark: `row 2 and row 4, row 14`
- English: „Naprawa” is a branch of „Wytwarzanie broni”; D-561 gives the wear of the flint, sharpening and patching.
- Polish: „Naprawa” jest gałęzią „Wytwarzania broni”, a zużycie krzesiwa, ostrzenie i łatanie opisuje D-561.

### D-561

- Foundation entries, row 6. Mark: `the cycle's (the overflow of D-145; rows 4 and 14)`
- English: Each finished „Skrzesaj” takes one use of the flint, which breaks at its limit; „Naostrz” gives a hatchet back 10 uses for a stone and „Załataj” gives worn clothing back 120 minutes for two fibres.
- Polish: Każde skończone „Skrzesaj” zdejmuje jedno użycie krzesiwa, które przy granicy pęka; „Naostrz” cofa toporkowi 10 użyć za kamień, a „Załataj” ubraniu 120 minut za dwa włókna.
- Added pair of examples, word for word:
    - complies: a flint of 20 uses worn by 19 leaving the backpack when the next „Skrzesaj” finishes; „Naostrz — Toporek” with two hatchets at the belt sharpening the one of the first pocket; a cap with 4 minutes left breaking under „Załataj” and both fibres staying
    - violates: an interrupted „Skrzesaj” wearing the flint; „Naostrz” sharpening a hatchet of the backpack; „Załataj” carried out on a cap that has lost 60 minutes; the chance of „Oszczędne krzesanie” drawn from the generator of the gatherings

### D-451

- Foundation entries, row 7. Mark: `row 4`
- English: „Skrzesaj” takes the flint from the backpack, the one exception to taking pieces from the gear.
- Polish: „Skrzesaj” bierze krzesiwo z plecaka — jedyny wyjątek od brania egzemplarza z wyposażenia.
- Added pair of examples, word for word:
    - complies: „Skrzesaj” taking the use from the flint of the backpack
    - violates: „Skrzesaj” not carried out with a flint in the backpack because no pocket of the gear holds one

### D-469

- Foundation entries, row 8. Mark: `row 3 and row 14`
- English: The flint is a tool kept piece by piece; only such a tool is marked for sharpening and only clothing for patching.
- Polish: Krzesiwo jest narzędziem trzymanym w egzemplarzach; do ostrzenia dane oznaczają tylko takie narzędzie, a do łatania tylko ubranie.
- Added pair of examples, word for word:
    - complies: a flint made at the first level whose words give no minutes; the mark of patching on the fur tunic and none on the hide shield
    - violates: a flint that shortens „Skrzesaj” though its maker held no rank of „Ostrzejsze narzędzia”; the mark of sharpening on the flint

### D-121

- Foundation entries, row 9. Mark: `row 5, row 14 and row 17`
- English: The first stone reveals the flint, the first flint both „Skrzesaj”, the first finished „Skrzesaj” reveals „Zasil” alone, and each repairing action comes with its tree.
- Polish: Pierwszy kamień odsłania krzesiwo, pierwsze krzesiwo — oba „Skrzesaj”, pierwsze skończone „Skrzesaj” — samo „Zasil”, a czynności naprawiające wchodzą ze swoim drzewem.
- Added pair of examples, word for word:
    - complies: the first flint crafted bringing „Skrzesaj — ognisko”, „Skrzesaj” and the tree „Krzesanie ognia” in the game minute the craft ends; the first finished „Skrzesaj — Patyk” bringing „Zasil” alone
    - violates: „Skrzesaj” brought by the first gathered stone; the condition „Energia natury poniżej” brought by the first finished „Skrzesaj”

### D-290

- Foundation entries, row 10. Mark: `row 6 and row 14`
- English: Both „Skrzesaj” stand after „Zapal” and „Naostrz” and „Załataj” after „Napraw” in the pick.
- Polish: W wyborze czynności oba „Skrzesaj” stoją po „Zapal”, a „Naostrz” i „Załataj” po „Napraw”.
- Added pair of examples, word for word:
    - complies: „Skrzesaj” one cell in Ogień right after „Skrzesaj — ognisko”, its targets in the pick of the target
    - violates: „Naostrz” and „Załataj” standing in Czary or before „Napraw”

### D-495

- Foundation entries, row 11. Mark: `row 1 and row 10`
- English: There are eighteen skills, with the curves of the four of the craftsman in place of the old one.
- Polish: Umiejętności jest osiemnaście, a w miejsce starej krzywej wchodzą cztery krzywe rzemieślnika.
- Added pair of examples, word for word:
    - complies: the making of a rope growing „Wytwarzanie narzędzi” and that of the hide shield „Wytwarzanie ubrań”
    - violates: the making of the bandage growing a tree of the craftsman

### D-496

- Foundation entries, row 12. Mark: `row 2 and row 10`
- English: The tiers of the branches of the four craftsman trees.
- Polish: Rzędy gałęzi czterech drzew rzemieślnika.

### D-379

- Foundation entries, row 13. Mark: `row 2 and row 10`
- English: The branches of the old tree leave this decision for D-562.
- Polish: Gałęzie starego drzewa wychodzą z tej decyzji do D-562.

### D-562

- Foundation entries, row 14. Mark: `the cycle's (the overflow of D-379; rows 2 and 10)`
- English: The effects and prices of the branches of the four craftsman trees, those of making acting at the making.
- Polish: Skutki i ceny gałęzi czterech drzew rzemieślnika; gałęzie wytwarzania działają przy wytworzeniu.
- Added pair of examples, word for word:
    - complies: „Mocne wiązanie” giving the spear 5 blows more for each rank and the knives none; „Sprawne ręce” of the tree of tools making the rope, the flint, the hatchet and the hide carrier 2 minutes sooner for each rank and the club not; „Ostra krawędź” adding 2 damage to a club at its making; „Ciepły splot” raising a tunic of 26 % to 28 %; „Sucha hubka” leaving the sticks of the backpack at „Skrzesaj — ognisko” and taking the stick at „Skrzesaj — Patyk”
    - violates: a rank bought after the making changing a piece made; „Mocne wiązanie” giving a knife blows more; „Ostrzejsze narzędzia” of the character that uses a hatchet, and not of its maker, shortening the gathering; a number of a branch written into the code of the simulation rather than into the data

### D-416

- Foundation entries, row 15. Mark: `row 27 and row 28`
- English: Wiedza keeps one list of trees, a branch with no number has no tiles of steps, and „Wprawne krzesanie” writes „do ”.
- Polish: Wiedza zostaje przy jednej liście drzew, gałąź bez liczby nie ma kafli stopni, a „Wprawne krzesanie” pisze „do ”.
- Added pair of examples, word for word:
    - complies: the steps of „Wprawne krzesanie” reading „0 min skrócenia” and then „do 1 min skrócenia”; „Ostrzenie” standing with its description and price and no tiles of steps
    - violates: a tile of steps at „Sucha hubka”

### D-199

- Foundation entries, row 16. Mark: `row 28`
- English: A branch with no number shows its price without before-and-after values, and „Wprawne krzesanie” writes „do ”.
- Polish: Gałąź bez liczby pokazuje cenę bez „teraz → po kupnie”, a „Wprawne krzesanie” pisze „do ”.

### D-467

- Foundation entries, row 17. Mark: `row 23`
- English: The player reads the wear of clothing, the shield and the flint too.
- Polish: Gracz czyta też zużycie ubrań, tarczy i krzesiwa.
- Added pair of examples, word for word:
    - complies: a flint of 20 uses worn by 3 that shortens nothing on a tile named „Krzesiwo — 17/20 użyć”, and one of a maker with „Ostrzejsze narzędzia” ending with „, 1 min szybciej”; „Czapka z włókna” giving its minutes and its insulation in its line on the screen Postać
    - violates: „Krzesiwo — 17/20 użyć, 0 min szybciej”; the wear of a flint in the badge of the backpack

### D-477

- Foundation entries, row 18. Mark: `row 9`
- English: The instrument makes the craftsman's things a program names from the stock, by recipe, with middle numbers, and none on the map of the meeting or before it.
- Polish: Przyrząd robi wyroby rzemieślnika z zapasu według przepisu, z liczbami ze środka przedziału, a na mapie spotkania i przed nią — wcale.
- Added pair of examples, word for word:
    - complies: a program that names a hatchet in its gear making the stock seek a stone, a stick and three fibres, and the hatchet made of them with 4 minutes and 30 uses
    - violates: a hatchet in the stock of a map whose stock holds no stone; the leather tunic in the gear of the program measured on the map where the craftsman is met; the numbers of a made club drawn by chance

### D-468

- Foundation entries, row 19. Mark: `none of its own (*Decisions in play*); rationale only`
- English: The program of Martwa strefa takes its club from the stock and does not make it.
- Polish: Program Martwej strefy bierze tłuk z zapasu, a nie robi go.

### D-380

- Foundation entries, row 20. Mark: `row 20 (and *To do*, point 14)`
- English: The new actions name their reasons in the order of „Napraw”, and the lack of a flint where „Zapal” names the lack of energy.
- Polish: Nowe czynności nazywają powody w kolejności „Napraw”, a brak krzesiwa stoi tam, gdzie u „Zapal” brak energii.
- Added pair of examples, word for word:
    - complies: „Naostrz — Toporek” with a hatchet worn by 4 uses and no stone naming the wear; „Skrzesaj — ognisko” with no stick and no flint naming the sticks
    - violates: „Załataj” of a cap not worn naming the lack of fibre

### D-289

- Foundation entries, row 21. Mark: `row 12`
- English: The reason names the archetype before the player has met it; „Naostrz” with no known target says so.
- Polish: Powód nazywa archetyp także przed jego poznaniem; „Naostrz” bez znanego celu mówi „nie znasz jeszcze celu”.
- Added pair of examples, word for word:
    - complies: in the map run of a mage on Las, before the craftsman is met, „Wytwórz” open with „Sznur” greyed among its targets with „robi to rzemieślnik”, and „Napraw”, „Naostrz”, „Załataj” and both „Skrzesaj” greyed whole; „Naostrz” of a craftsman with „Ostrzenie” bought and no hatchet known reading „nie znasz jeszcze celu”
    - violates: „Sznur” missing from the targets of „Wytwórz” until the craftsman is met; „Naostrz” of a mage reading „gałąź niewykupiona”

### D-310

- Foundation entries, row 22. Mark: `row 12`
- English: The reason of a rule names the archetype before the player has met it too.
- Polish: Powód przy regule też nazywa archetyp, którego gracz jeszcze nie poznał.
- Added pair of examples, word for word:
    - complies: „Wytwórz — Sznur” in the program of a mage on Las reading „robi to rzemieślnik” before the craftsman is met
    - violates: the same rule reading „jeszcze nieodkryte” because the archetype is not met

### D-472

- Foundation entries, row 23. Mark: `row 11`
- English: The bonus of the level moves the interval only up to the fourth level.
- Polish: Premia za poziom przesuwa przedział tylko do poziomu 4.
- Added pair of examples, word for word:
    - complies: a maker at the ninth level with no branch drawing a piece in the interval of the fourth
    - violates: a maker at the fifth level drawing in an interval higher than that of the fourth

### D-340

- Foundation entries, row 24. Mark: `row 15`
- English: The break of a flint gives the entry „Krzesiwo pękło”.
- Polish: Pęknięcie krzesiwa daje wpis „Krzesiwo pękło”.
- Added pair of examples, word for word:
    - complies: one entry „Krzesiwo pękło” at the game minute in which the „Skrzesaj — ognisko” that takes the last use of the flint ends
    - violates: „Krzesiwo pękł”; the entry at the game minute in which that „Skrzesaj” starts

### D-363

- Foundation entries, row 25. Mark: `row 16`
- English: The price of „Skrzesaj” names „1 użycie krzesiwa”; the use of a hatchet is no price.
- Polish: Cena „Skrzesaj” podaje „1 użycie krzesiwa”, a użycie toporka ceną nie jest.
- Added pair of examples, word for word:
    - complies: „Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)” at the cell of its pick; „Naostrz” with no price at its cell and „Toporek (1 kamień)” in the pick of its target
    - violates: „Skrzesaj — ognisko (2 patyki)”, the flint left out; „Zbierz — Patyk (1 użycie toporka)”

### D-306

- Foundation entries, row 26. Mark: `row 25`
- English: A pick of the value already picked changes nothing; „Skrzesaj” gets the note of the backpack, „Naostrz” and „Załataj” none.
- Polish: Wybór tej samej wartości niczego nie zmienia; „Skrzesaj” ma uwagę o plecaku, a „Naostrz” i „Załataj” nie.
- Added pair of examples, word for word:
    - complies: „2 w plecaku” under „Patyk” as the target of „Skrzesaj” with two sticks in the backpack; no note under „Toporek” as the target of „Naostrz”
    - violates: „brak w plecaku — reguła poczeka” under a cap the character wears, as the target of „Załataj”

### D-318

- Foundation entries, row 27. Mark: `row 22`
- English: With every action that has no place given, and in a fight, the character stays where it stands.
- Polish: Przy każdej czynności bez podanego miejsca i w walce postać zostaje tam, gdzie stoi.
- Added pair of examples, word for word:
    - complies: „Skrzesaj — ognisko” taking the craftsman to the place of the campfire, and „Skrzesaj — Patyk”, „Napraw” and „Naostrz” leaving it where it stands
    - violates: „Załataj” taking the character to a place of its own

### D-443

- Foundation entries, row 28. Mark: `row 21`
- English: An action on the campfire and one with no target keep a kind of their own for good.
- Polish: Czynność na ognisku i czynność bez celu mają na stałe własny rodzaj.
- Added pair of examples, word for word:
    - complies: „Skrzesaj — ognisko” a kind of its own beside „Skrzesaj” with a thing to light as its target
    - violates: „Skrzesaj — Patyk” and „Skrzesaj — Pochodnia” two kinds of action

### D-456

- Foundation entries, row 29. Mark: `row 26`
- English: The decision keeps the rules of the slots and the data say which item fits where.
- Polish: Decyzja trzyma zasady miejsc, a przydział rzeczy do miejsc trzymają dane.

### D-120

- Foundation entries, row 30. Mark: `row 24`
- English: „Wytwórz — ognisko” for every archetype gives nothing, since both have „Wytwarzanie ogniska”.
- Polish: „Wytwórz — ognisko” dla każdego archetypu nic nie daje, bo oba mają „Wytwarzanie ogniska”.

### D-72

- Foundation entries, row 31. Mark: `none of its own (*Decisions in play*)`
- English: „Skrzesaj — {rzecz}” needs a revealed tile, as „Zapal” does.
- Polish: „Skrzesaj — {rzecz}” wymaga odkrytego kafelka, jak „Zapal”.
- Added pair of examples, word for word:
    - complies: „Skrzesaj — Patyk” passed over on the entrance not yet revealed
    - violates: „Skrzesaj — Patyk” carried out on a tile not yet revealed

### D-455

- Foundation entries, row 31. Mark: `none of its own (*Decisions in play*)`
- English: Neither „Skrzesaj” takes a piece from the gear to light.
- Polish: Żadne „Skrzesaj” nie bierze do zapalenia rzeczy z wyposażenia.
- Added pair of examples, word for word:
    - complies: „Skrzesaj — Patyk” refused with a stick in the main hand alone
    - violates: „Skrzesaj — Patyk” lighting the stick of the main hand

### D-96

- Foundation entries, row 32. Mark: `row 18 and row 19 (a pointer to D-563)`
- English: The sentence of D-563 stands last in the notice of a carried game.
- Polish: Zdanie z D-563 stoi na końcu komunikatu o przeniesionej grze.
- Added pair of examples, word for word:
    - complies: the sentence of D-563 standing after every other sentence of the notice
    - violates: the sentence of D-563 standing before the lost things

### D-563

- Foundation entries, row 32. Mark: `the cycle's (the overflow of D-96; rows 18 and 19)`
- English: A carried game names the lost skill of making once for each mage that practised it, and names the programs whose rules the mage now passes over.
- Polish: Przeniesiona gra wymienia przepadłą umiejętność raz dla każdego maga z wprawą i nazywa programy z regułami, które mag pominie.
- Added pair of examples, word for word:
    - complies: a carried game with two mages that made clubs naming the lost skill twice, once with each name; a program „Las nocą” with the rule „Wytwórz — Tłuk” named in the last sentence, and the same program with „Wytwórz — Opatrunek” alone not
    - violates: a mage with no practice in the skill named among the losses; the sentence of the programs standing above a game carried from a later version; the practice of the lost skill given to a craftsman

### craftsman-first-maps (invariant)

- Foundation entries, row 33. Mark: `row 13`
- English: A craftsman passes Skraj lasu and Las with a flint of its own and no nature energy, on at least one judging seed each.
- Polish: Rzemieślnik przechodzi Skraj lasu i Las z własnym krzesiwem i bez energii natury, na co najmniej jednym ziarnie oceny każdą.

### D-387

- Foundation entries, row 36. Mark: `the cycle's (the plan's reading of the log)`
- English: The rejected tool of crafting speaks of weapons, tools and clothing, and D-562 joins the decisions that hold numbers of the skills.
- Polish: Odrzucone narzędzie do wytwarzania mówi o broni, narzędziach i ubraniach, a D-562 dochodzi do decyzji z liczbami umiejętności.
