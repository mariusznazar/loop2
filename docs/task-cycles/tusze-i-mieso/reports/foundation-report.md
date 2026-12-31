# Report of the foundation step — tusze-i-mieso

**Status:** done. All 30 rows of *Foundation entries* are written, with 7 corrections of other entries beside them. Rows 18 and 19 stand as new decisions, D-1314 and D-1315.

## Files and commit

- Commit `14227a1ff987786e081d8716a516e2a860773561`, on `task/tusze-i-mieso`, not pushed.
- `foundations/decisions.md` +288 −164. No other file changed; no invariant, glossary or part-map entry was needed.

## Points that need the orchestrator

1. **`tests/balance/progression-feed.test.mjs` is outside Slice 1's *Change*.** It quotes the altered sentence of D-952 at lines 545, 659 and 683. Slice 1 has to take this file too, or the foundation check stays red. Rejected: leaving D-952 as it was, "holds as many pieces as the chest of the game takes" — false once a chest is full by places.
2. **Rows 18 and 19 became new decisions.** Row 18 is D-1314 instead of a change of D-340, row 19 is D-1315 instead of a change of D-305. Each old entry stands near the limit of 600 words (596 and 590), so the sentences do not fit. Both new ones say `narrows` over the old one, which is unaltered. A slice that reads D-340 or D-305 must read D-1314 or D-1315 with it. Cost: the reader of each old entry has to find the new one. The passages that give the outcome are *Settlements to record*, 15 and 16, of `task.md`.
3. **Line numbers of `foundations/decisions.md` in the plan's *Read* lines have moved**, by up to about 120 lines. Find each entry by its number.
4. **Two corrections ask a slice for behaviour that its text may not name.** D-244: a missing meat names the cook whose camp program dresses the right carcass (`src/browser/sim/waited-things.ts`, `makersOf`). D-306: the targets of „Opraw” carry the notes „{n} w plecaku” and „brak w plecaku — reguła poczeka” (`src/browser/view/rule-picks.ts`). Without them the meat would read „nikt tego nie robi ani nie przynosi” while a cook makes it, and a carcass would carry no note though it is taken from the backpack.
5. **D-548 follows To do, 8 of the task**, as Slice 10 of the plan makes it: today `src/browser/sim/completed-understanding.ts` takes no beaten attack as proven.

## Entries

Meaning in English and in Polish, and the example clauses added, word for word.

- **D-1310** — new; mark: row 1. Foundation entries, row 1. 
  - EN: Nobody eats raw meat; everyone dries it, and it is cooked only in a dish.
  - PL: Surowego mięsa nikt nie je; każdy je suszy, a gotuje się je tylko w potrawie.
  - added, complies: a mage and a craftsman that dry meat with „Wytwórz”; a hungry character with no camp program leaving raw meat in the chest and eating dried meat
  - added, violates: „Zjedz — Mięso” in the pick of an action; the drying of meat open to the cook alone; dried meat that ends the work of an eaten dish
- **D-1311** — new; mark: row 2. Foundation entries, row 2. 
  - EN: There is one meat and one dried meat, and a bear gives more pieces.
  - PL: Jest jedno mięso i jedno suszone, a niedźwiedź daje więcej sztuk.
  - added, complies: 3 pieces of meat from the carcass of a wolf and 5 from that of a bear, all in one tile of the chest
  - added, violates: „mięso niedźwiedzia” as an item of its own; a carcass that takes 5 places and gives 6 pieces of meat with no branch bought
- **D-1312** — new; mark: row 3. Foundation entries, row 3. 
  - EN: The cook has a tree „Oprawianie” of two branches, one saving time and one giving a chance of more meat.
  - PL: Kucharz ma drzewo „Oprawianie” z dwiema gałęziami: krótsza praca i szansa na dodatkowe mięso.
  - added, complies: a dressing of 20 minutes lasting 12 with two ranks of „Szybkie oprawianie”; a map run with a dressing drawing the same gatherings from its seed as before the branch was bought
  - added, violates: „Oprawianie” among the predispositions of the mage; a chance drawn for each piece of meat; a third branch that brings the skin of a dressed animal
- **D-1313** — new; mark: row 4. Foundation entries, row 4. 
  - EN: The dressing needs only the carcass, which goes at the end, so an attack costs no carcass.
  - PL: Oprawianie wymaga tylko tuszy, która znika na końcu, więc napaść jej nie zabiera.
  - added, complies: a cook with an empty main hand and no campfire on its tile that dresses a carcass; the same carcass in the backpack after a wolf broke the dressing off
  - added, violates: „Opraw” refused with no stone knife; „Opraw” refused where no campfire burns; the carcass gone at the start of the dressing
- **D-64** — changed; mark: row 5. Foundation entries, row 5. 
  - EN: The backpack counts places; a carcass takes 5 and any other thing 1.
  - PL: Plecak liczy miejsca: tusza zajmuje 5, każda inna rzecz 1.
  - added, complies: a character wearing the item of „Plecy” gathering until its backpack holds its carrying capacity and the places that item adds; a carcass going into a backpack with 5 free places and staying out of one with 4
  - added, violates: a carcass counted as one place of the cap
- **D-50** — changed; mark: row 6. Foundation entries, row 6. 
  - EN: The chest counts places by the same rule.
  - PL: Skrzynka liczy miejsca tak samo.
  - added, complies: a chest with 4 free places taking in no carcass and 4 pieces of meat
  - added, violates: a carcass counted in the chest as one place
- **D-480** — changed; mark: row 7. Foundation entries, row 7. 
  - EN: A carcass comes after the other loot, only up to the number on „Wynieś”; a fox leaves none.
  - PL: Tusza wchodzi po reszcie łupu i tylko do liczby z listy „Wynieś”; lis jej nie zostawia.
  - added, complies: with 1 carcass of the wolf on the frozen list „Wynieś”, the carcass of the first beaten wolf taken after its skin and fang, and that of the second left while the first is in the backpack; a carcass written on the list of the copy during the map run changing nothing in that map run
  - added, violates: a carcass that comes with no list naming it, as the skin does; a cook that takes a carcass its list does not name; a carcass left by a fox
- **D-479** — changed; mark: row 8. Foundation entries, row 8. 
  - EN: A dressing grows „Oprawianie”, the drying of meat grows „Jedzenie”.
  - PL: Oprawienie rozwija „Oprawianie”, suszenie mięsa rozwija „Jedzenie”.
  - added, complies: one dressing that gives 3 pieces of meat adding 1 practice to „Oprawianie”; a mage that dries meat adding practice to „Jedzenie”
  - added, violates: a dressing adding practice to „Gotowanie”; the drying of meat adding practice to „Oprawianie”
- **D-1004** — changed; mark: row 9. Foundation entries, row 9. 
  - EN: Hunger stops no dressing, drying or cooking; a dead campfire stops the drying alone, and cooking as far as it needs the fire.
  - PL: Głód nie wstrzymuje oprawiania, suszenia ani gotowania; wygasłe ognisko wstrzymuje suszenie, a gotowanie tylko, gdy ono wymaga ognia.
  - added, complies: a hungry character with raw meat alone in the chest and a burning campfire that dries the meat and then eats it; a hungry cook that dresses a carcass beside a campfire that went out
  - added, violates: a hungry character standing beside raw meat, a burning campfire and its own rule that dries it; a drying begun while the campfire does not burn; hunger that no longer stops the making of a rope
- **D-121** — changed; mark: row 10. Foundation entries, row 10. 
  - EN: The first beaten wolf or bear reveals its carcass, meat and dried meat.
  - PL: Pierwszy pokonany wilk albo niedźwiedź odkrywa swoją tuszę, mięso i suszone mięso.
  - added, complies: the first wolf beaten in a manual map run bringing its carcass, meat and dried meat though the list „Wynieś” names no carcass
  - added, violates: the carcass of a wolf brought only by the first one in the backpack
- **D-1017** — changed; mark: row 11. Foundation entries, row 11. 
  - EN: Meeting the cook reveals „Opraw” and its tree.
  - PL: Spotkanie kucharza odkrywa „Opraw” i jego drzewo.
  - added, complies: a player who meets the cook with no animal beaten yet knowing „Opraw” and „Oprawianie”
  - added, violates: „Opraw” brought by the first beaten wolf, or by the first carcass in the backpack
- **D-770** — changed; mark: row 12. Foundation entries, row 12. 
  - EN: „Oprawianie” is the one tree of numbers alone, until „Przynęta” comes.
  - PL: „Oprawianie” to jedyne drzewo z samych liczb, do czasu gałęzi „Przynęta”.
  - added, violates: a new tree beside „Oprawianie” whose every branch raises or lowers a number; a branch made up for „Oprawianie” in place of „Przynęta” only to meet this rule
- **D-1092** — changed; mark: row 13. Foundation entries, row 13. 
  - EN: Carcasses and meat stay out of a map that asks for feeding, by a list the game computes.
  - PL: Na mapę wymagającą nakarmienia nie wejdzie też tusza ani mięso, a listę liczy gra.
  - added, complies: a second map that asks for feeding keeping out every food, every dish, every carcass and meat; a new food kept out with no change of a map
  - added, violates: the carcass of the wolf let in because nobody eats it; the name of a food written into the row of such a map
- **D-1290** — changed; mark: row 14. Foundation entries, row 14. 
  - EN: Only dishes enter a map that asks for a dish, by a list the game computes.
  - PL: Na mapę wymagającą potrawy wchodzą tylko potrawy, a listę liczy gra.
  - added, complies: a third map that asks for a dish keeping out the berry, the dried berry, the mushroom, the carcasses, meat and dried meat, and letting the soup in
  - added, violates: raw meat let in because nobody eats it; a new food that is no dish written by hand into the row of one such map
- **D-376** — changed; mark: row 15. Foundation entries, row 15. 
  - EN: „Wolne miejsca w plecaku” reads places and „Zapas” reads pieces.
  - PL: „Wolne miejsca w plecaku” podaje miejsca, a „Zapas” sztuki.
  - added, complies: a backpack of 15 places with one carcass alone reading 1 at „Zapas” of it and 10 at „Wolne miejsca w plecaku”
  - added, violates: „Zapas” of a carcass reading 5
- **D-179** — changed; mark: row 16. Foundation entries, row 16. 
  - EN: A thing that does not fit stays out whole and does not hold back those after it on the list.
  - PL: Rzecz, która się nie mieści, zostaje cała i nie blokuje następnych z listy.
  - added, complies: with 4 places left, a list „Wynieś” of a carcass and then 4 pieces of meat bringing the meat
  - added, violates: the same list bringing nothing, cut at the carcass
- **D-439** — changed; mark: row 17. Foundation entries, row 17. 
  - EN: Judgings, loops and manual runs read „Wynieś” alike.
  - PL: Ocena programu, pętla i ręczna wyprawa czytają „Wynieś” tak samo.
  - added, complies: a program with a carcass on „Wynieś” and a rule „Opraw” taking the same course from one seed in a judging and in a map run
  - added, violates: a judging in which no carcass ever comes into the backpack
- **D-1314** — new; mark: the cycle's (row 18). Foundation entries, row 18. 
  - EN: The chronicle names a carcass that was asked for and lost, with „za mało miejsca”, and is silent on one not asked for.
  - PL: Kronika podaje tuszę z listy straconą przez „za mało miejsca”, a o niezamówionej milczy.
  - added, complies: „Bierze łup: skóra wilka, kieł wilka; przepada, bo za mało miejsca w plecaku: tusza wilka” with 6 free places and the carcass on the list; „Bierze łup: skóra wilka, kieł wilka” with no carcass on the list
  - added, violates: „przepada, bo plecak pełny: tusza wilka” with 4 places still free; a carcass that the list does not name given as lost
- **D-1315** — new; mark: the cycle's (row 19). Foundation entries, row 19. 
  - EN: A rule „Opraw” whose carcass is on neither list gets the mark „!” and is told to use „Wynieś”.
  - PL: Reguła „Opraw” z tuszą spoza obu list dostaje znak „!” z radą, by dopisać ją do „Wynieś”.
  - added, complies: a rule „Opraw — Tusza wilka” on a map with wolves, the carcass on neither list, marked 15 real seconds after the start of the map run, and the mark gone once the carcass is written on „Wynieś” in that map run
  - added, violates: no mark there because the wolf leaves a carcass; a mark at that rule while „Zabierz” names the carcass; an explanation that does not name the list „Wynieś”
- **D-992** — changed; mark: row 20. Foundation entries, row 20. 
  - EN: A camp program may hold „Opraw”, last on its list.
  - PL: Program obozowy może mieć „Opraw”, na końcu listy czynności.
  - added, complies: „Opraw — Tusza wilka” picked in a camp program, checked and loaded back with the saved game
  - added, violates: „Opraw” missing from the pick of a camp program, or refused there by the program check
- **D-65** — changed; mark: row 21. Foundation entries, row 21. 
  - EN: Gathering goes on while the backpack has a free place.
  - PL: Zbieranie trwa, dopóki w plecaku jest wolne miejsce.
  - added, complies: „Zbierz” passed over with 3 carcasses in a backpack of 15 places
  - added, violates: the same „Zbierz” carried out because the backpack holds 3 pieces
- **D-184** — changed; mark: row 22. Foundation entries, row 22. 
  - EN: The counter and the bar of the chest show places.
  - PL: Licznik i pasek skrzynki pokazują miejsca.
  - added, complies: a chest with one carcass and 2 berries reading „7 / 60”
  - added, violates: the same chest reading „3 / 60”
- **D-187** — changed; mark: row 23. Foundation entries, row 23. 
  - EN: The entry and exit caps of a map are counted in places.
  - PL: Limity wejścia i wyjścia mapy są w miejscach.
  - added, complies: a carcass kept out by an entry cap of 4
  - added, violates: an exit cap of 4 that lets 4 carcasses out
- **D-188** — changed; mark: row 24. Foundation entries, row 24. 
  - EN: The warning of a cut plan says „miejsc” and compares places.
  - PL: Ostrzeżenie o przyciętym planie mówi o miejscach i porównuje miejsca.
  - added, complies: the line standing at an entry cap of 4 where the take list names one carcass
  - added, violates: no line there because the list asks for 1 piece
- **D-311** — changed; mark: row 25. Foundation entries, row 25. 
  - EN: The heading of the backpack shows places.
  - PL: Nagłówek plecaka pokazuje miejsca.
  - added, complies: a backpack with one carcass alone headed „Plecak 5/15”, the badge of the carcass counting 1
  - added, violates: the same backpack headed „Plecak 1/15”
- **D-495** — changed; mark: row 26. Foundation entries, row 26. 
  - EN: „Oprawianie” levels at 2, 5, 10 and 17.
  - PL: „Oprawianie” zdobywa poziomy przy 2, 5, 10 i 17.
  - added, complies: 2 practice of „Oprawianie” giving one
- **D-496** — changed; mark: row 27. Foundation entries, row 27. 
  - EN: Its two branches stand at tiers 1 and 2.
  - PL: Jego gałęzie stoją na progach 1 i 2.
  - added, complies: „Dokładne cięcie” open to a cook at level 2 of „Oprawianie” and not at level 1
  - added, violates: both branches of „Oprawianie” open from level 1
- **D-290** — changed; mark: row 28. Foundation entries, row 28. 
  - EN: „Opraw” stands in Żywność after the cookings, before „Nakarm”.
  - PL: „Opraw” stoi w Żywności po gotowaniu, przed „Nakarm”.
  - added, complies: „Opraw” between „Ugotuj w garnku” and „Nakarm”
  - added, violates: „Opraw” in Wytwarzanie
- **D-289** — changed; mark: row 29. Foundation entries, row 29. 
  - EN: „Opraw” with no known carcass is greyed „nie znasz jeszcze celu”.
  - PL: „Opraw” bez znanej tuszy jest wyszarzone: „nie znasz jeszcze celu”.
  - added, complies: „Odłup” with no known ore and „Opraw” with no known carcass greyed with „nie znasz jeszcze celu”
- **D-487** — changed; mark: row 30. Foundation entries, row 30. 
  - EN: Meat says which carcasses it comes from, computed from the data.
  - PL: Mięso podaje, z jakich tusz pochodzi, wyliczone z danych.
  - added, complies: two lines at meat, one for the carcass of the wolf and one for that of the bear
  - added, violates: one line at meat that names the carcass of the wolf alone
- **D-515** — changed; mark: the cycle's. Outside the 30 rows. 
  - EN: The counter of the phone tab „Plecak” shows places.
  - PL: Licznik zakładki „Plecak” w telefonie pokazuje miejsca.
  - added, complies: „5/15” under „Plecak” for a backpack with one carcass alone
  - added, violates: „1/15” there
- **D-379** — changed; mark: the cycle's. Outside the 30 rows. 
  - EN: „Mocne plecy” adds a place.
  - PL: „Mocne plecy” dodaje miejsce.
- **D-244** — changed; mark: the cycle's. Outside the 30 rows. 
  - EN: A character whose camp program dresses the right carcass counts as one who makes the missing meat.
  - PL: Kto w programie obozowym oprawia właściwą tuszę, liczy się jako robiący brakujące mięso.
  - added, complies: „mięso 0 z 3 — robi Bartek” where the camp program of Bartek, a cook, holds „Opraw — Tusza wilka”
  - added, violates: „nikt tego nie robi ani nie przynosi” at that meat
- **D-306** — changed; mark: the cycle's. Outside the 30 rows. 
  - EN: The note at a target of „Opraw” reads as at „Zjedz”: what the backpack holds.
  - PL: Dopisek przy celu „Opraw” działa jak przy „Zjedz”: mówi, co jest w plecaku.
  - added, complies: „1 w plecaku” at the carcass of the wolf that the backpack holds
  - added, violates: no note at a carcass, as at a target of „Wytwórz”
- **D-952** — changed; mark: the cycle's. Outside the 30 rows. 
  - EN: In the balance instrument a full chest is one with no free place.
  - PL: W narzędziu balansu pełna skrzynka to taka bez wolnego miejsca.
- **D-481** — changed; mark: the cycle's. Outside the 30 rows. 
  - EN: Only an example under Verification says places; no rule changed.
  - PL: Tylko przykład mówi o miejscach; reguła bez zmian.
  - added, complies: the item of „Plecy” raising the backpack by the same places after many map runs as when it was made
- **D-548** — changed; mark: the cycle's. Outside the 30 rows. 
  - EN: A saved game that holds a beaten animal's skin or fur is also given that animal's carcass and meat.
  - PL: Zapis gry ze skórą lub futrem pokonanego zwierzęcia dostaje też jego tuszę i mięso.
  - added, complies: a carried game that holds the bear's fur getting the bear's carcass, meat and dried meat
  - added, violates: the carcass of the bear given to a carried game that holds the bear, met and never beaten, and not its fur

## Verification clauses

- Removed `tests:` clauses, since their entry's binding sentences changed: D-50, D-65, D-184, D-188, D-480, D-515. The parts that lined tests hold need no naming.
- For D-480, the leaving at the limit of turns and the death in an encounter have tests in `tests/sim/loot.test.mjs` with no `decision:` line for them, so the entry names both as unchecked.
- Not checked: whether every part of the removed clause of D-515 is held by a lined test. The part "the editing standing there as it was, with its pick open and its typed text, once „Program” is picked again" has no title of its own; the nearest test is "each tab of the phone shows its content alone, and a content left and come back to is the same element", in `tests/view/run-screen-phone.test.mjs`. No binding sentence says that part, so the entry does not name it.
- Every part that comes in later slices stands as unchecked with a pair. The slice that adds its test takes the part out.

## Choices made

- **Wording of the approved projections kept.** The *Rationale* of D-480 still says that the game has no action that throws a thing out of the backpack. That was untrue before this change (D-484, „Wyrzuć”); it was not in the dispatch, so it stands. Cost: a stale reason stays.
- **Shortened to fit 600 words:** D-121, D-376, D-306 and D-311 stand at 600, D-289 at 599. A further sentence in any of them needs a decision of its own.
- **Answers of the day's advisor are marked as not confirmed by the author of the game**, as the log does. This holds for rows 4, 6, 8, 10, 11 and 13 to 17 of the settlements where the source gives no confirmation by him.
- **"What was weighed is unknown"** stands in *Rejected* wherever the task gives an answer with no other way.
- In D-1092 the carcass and the meat have a weighed way in the source, and in D-1290 they have none, so D-1290 says unknown.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 90 errors. Every one is "the quotation stands in no binding sentence", in 32 test files, which the handoff expects; nothing else is reported. On the unchanged base: exit 0, 0 errors.
- The same with `--skip-test-citations`: exit 1, the same 90 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `git diff --check` before the commit: no finding.
- Not run: `npm test`, as this step changes no code.
- Own-work check: every changed entry counted against 600 words by script; the diff of the commit read as word differences. Found and corrected before the commit: two lost commas in *Verification* of D-306 and D-311, and an invented reason in *Rejected* of D-1290.
- No walk: nothing the user sees changed.

### The quotes Slice 1 replaces

- `tests/balance/progression-feed.test.mjs`: 545 (D-952), 659 (D-952), 683 (D-952)
- `tests/sim/camp-cooking-pick.test.mjs`: 65 (D-1004), 83 (D-1004)
- `tests/sim/camp-programs.test.mjs`: 178 (D-992)
- `tests/sim/cooking-tree.test.mjs`: 38 (D-479)
- `tests/sim/data.test.mjs`: 728 (D-1092), 1673 (D-64), 2095 (D-64)
- `tests/sim/fed-map.test.mjs`: 117 (D-1092)
- `tests/sim/flow.test.mjs`: 51 (D-50)
- `tests/sim/free-places.test.mjs`: 58 (D-376), 66 (D-376)
- `tests/sim/gather.test.mjs`: 113 (D-64), 114 (D-65), 143 (D-64), 144 (D-65), 265 (D-64), 287 (D-65)
- `tests/sim/judging.test.mjs`: 322 (D-64)
- `tests/sim/kept-out-items.test.mjs`: 191 (D-188), 297 (D-1290)
- `tests/sim/loop.test.mjs`: 775 (D-50)
- `tests/sim/loot.test.mjs`: 85 (D-64), 126 (D-64), 172 (D-64), 196 (D-64), 220 (D-64)
- `tests/sim/saved-game.test.mjs`: 226 (D-992), 1049 (D-64), 5120 (D-64)
- `tests/sim/skills.test.mjs`: 515 (D-64), 560 (D-64), 561 (D-65)
- `tests/sim/strong-back.test.mjs`: 104 (D-64)
- `tests/sim/traits.test.mjs`: 48 (D-64), 49 (D-64), 66 (D-64), 81 (D-64), 113 (D-64), 121 (D-64), 129 (D-64), 130 (D-64), 137 (D-64), 138 (D-64), 154 (D-64), 165 (D-64), 176 (D-64), 199 (D-64)
- `tests/sim/trip.test.mjs`: 138 (D-64), 233 (D-187), 259 (D-187), 295 (D-188), 443 (D-187), 599 (D-64), 823 (D-64), 824 (D-64), 842 (D-64), 843 (D-64), 859 (D-64)
- `tests/sim/waited-things.test.mjs`: 297 (D-244), 324 (D-244)
- `tests/view/branch-picks.test.mjs`: 95 (D-306), 129 (D-306)
- `tests/view/camp-programs.test.mjs`: 117 (D-992)
- `tests/view/chest-lines.test.mjs`: 67 (D-184)
- `tests/view/chest-pieces.test.mjs`: 131 (D-50)
- `tests/view/end-window.test.mjs`: 758 (D-64), 759 (D-64)
- `tests/view/headquarters-screen.test.mjs`: 377 (D-184), 859 (D-184), 915 (D-184)
- `tests/view/item-badges.test.mjs`: 61 (D-311), 71 (D-311), 91 (D-311), 99 (D-64), 111 (D-311)
- `tests/view/rule-picks.test.mjs`: 160 (D-290), 268 (D-306)
- `tests/view/run-header.test.mjs`: 495 (D-64), 496 (D-64)
- `tests/view/run-screen-phone.test.mjs`: 423 (D-515)
- `tests/view/send-card.test.mjs`: 826 (D-64), 827 (D-64), 828 (D-188), 879 (D-188)
- `tests/view/trip.test.mjs`: 160 (D-188)
- `tests/view/world-goods.test.mjs`: 117 (D-311), 134 (D-311)

## Other places that state what changed

Outside `foundations/`; none was changed.

- **Places in place of pieces, product code:** `src/browser/view/trip-lines.ts:22` and `src/browser/kitchen-sink/run-control-samples.tsx:137` („najwyżej … sztuk”); `src/browser/sim/data/map-defs.ts:120` ("whole-piece budgets"); `src/browser/view/backpack-badges.ts:7,23` and `src/browser/view/run-screen.tsx:209,228` („Plecak {pieces}/{cap}”); `src/browser/view/chest-lines.ts:62`; `src/browser/sim/data/branch-effects.ts:49` ("`amount` pieces for each rank").
- **Assertions with „sztuk” in the warning:** `tests/view/end-window.test.mjs:737,744,782`, `run-header.test.mjs:476,526`, `run-header-phone.test.mjs:40`, `send-card.test.mjs:867,898`, `trip.test.mjs:166`, `order-maker-warning.test.mjs:17`, `entry-warnings.test.mjs:25`, all in `tests/view/`.
- **Titles and comments that say pieces for the room:** `tests/view/chest-lines.test.mjs:66`, `headquarters-screen.test.mjs:858`, `chest-pieces.test.mjs:61`, `world-goods.test.mjs:3`, `away-report.test.mjs:348` in `tests/view/`; `tests/sim/traits.test.mjs:24,112,136`, `gather.test.mjs:20,140`, `free-places.test.mjs:3`, `camp-cooking.test.mjs:122`, `gear-acts.test.mjs:192`, `chest-leave.test.mjs:19`, `over-limit.test.mjs:12`, `kept-out-items.test.mjs:193` in `tests/sim/`; `guidelines/testing.md:540`, which quotes the title of `traits.test.mjs:112`. They stay true while every thing in them takes one place.
- **Loot (D-1314):** `src/browser/view/chronicle-entries.ts:656-668`, „przepada, bo plecak pełny”. The other „plecak pełny” (`src/browser/sim/branch-actions.ts:33,167`, `extraction.ts:70`, `program.ts:480`) are refusals for a thing of one place and stay true.
- **Lists of kept-out food (D-1092, D-1290):** `src/browser/sim/data/map-rows-cook.ts:36`, `map-rows-ore.ts:83`, `map-rows-orders.ts:80`.
- **Makers of a missing thing (D-244):** `src/browser/sim/waited-things.ts:96-114`.

## Searches

- Searched with `git ls-files -z` and `rg -U`, English and Polish: pieces of all items, {pieces}, whole-piece, „wpuszcza najwyżej”, total count of pieces, 15 and 60 pieces, carrying capacity, „udźwig”, keepsOut, „plecak pełny”, D-770, D-1092, D-1290, `takenBy`. The skills and guidelines were searched for „plecak”, „tusz”, „mięs”, „Zapas” and the numbers of the main entries; `loop2-balance/SKILL.md:262` names D-64 and stays true.
- Unclear: test comments that say pieces in another wording may remain; the list of titles above is not complete.
- Checked in the log and left unchanged: D-85, D-128, D-369, D-446, D-452, D-455, D-456, D-363, D-318, D-380, D-443, D-447, D-720, D-1009, D-1025. The invariants, `trip-transfer` among them, and the glossary need no change.
- Unread material: none of what the handoff names.

## Reach beyond the dispatch

None. Nothing was written outside `foundations/decisions.md`, this report and the working copies.

## Working copies

My helper scripts, dumps of entries and check outputs stood in `.runs/foundation/`. That directory is removed.
