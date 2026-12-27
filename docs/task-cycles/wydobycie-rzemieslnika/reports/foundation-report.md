# Foundation step — report

Status: done
Base: 51590dde. Commits: 71b825e3 `docs: :memo: write the foundation entries of the craftsman's extraction (D-953 to D-958)`.

## Entries

Row numbers follow the order of the table *Foundation entries* of the plan. The slices are those of the table's column "What depends on it" (the numbers of the merged plan). New decisions: D-953 to D-958; D-959 to D-969 stay free. Row 4 (sharpening counts, K7) is not written; it waits for the measurements.

| Row | Entry | Mark | Meaning (en) | Znaczenie (pl) | Slices whose tests hold it |
|---|---|---|---|---|---|
| 1 | D-953, new | row 1 | Ore is taken only by „Odłup” or „Rozłup” with a pickaxe in the hand; every attempt, a miss too, wears the pickaxe, and only a success gives practice. | Rudę bierze się tylko czynnością „Odłup” albo „Rozłup” z kilofem w ręce; każda próba, także chybiona, tępi kilof, a wprawę daje tylko udana. | 8, 11 |
| 2 | D-954, new | row 4 | The tree „Wydobycie” has five branches with these effects and prices; „Rozłup” surely gives two ores and breaks a pickaxe with at least 20 uses left. | Drzewo „Wydobycie” ma pięć gałęzi z podanymi skutkami i cenami; „Rozłup” daje na pewno dwie rudy i łamie kilof, któremu zostało co najmniej 20 użyć. | 9, 11 |
| 3 | D-955, new | row 5 | The whetstone is the first thing of ore; it holds a fixed 4 sharpenings and is used only when no stone is held. | Pierwszą rzeczą z rudy jest osełka; starcza na stałe 4 ostrzenia i zużywa się dopiero, gdy nie ma kamienia. | 6, 14 |
| 5 | D-136, changed | projected | Pieces extracted on the map count toward its condition while the character still has them; a change of the program zeroes the count. | Sztuki wydobyte na mapie liczą się, póki postać je ma; zmiana programu zeruje licznik. | 10, 11, 13 |
| 6 | D-438, changed | projected | Ore and things of ore count when a map of the mage is measured, save on four named maps and their rungs. | Ruda i rzeczy z rudy liczą się w pomiarze map maga, oprócz czterech nazwanych map i ich szczebli. | 24 |
| 7 | D-982, changed | row 3 | A map measured without the mage gives the mage its ore alone, and a map with the mark takes no thing of ore by any way. | Mapa mierzona bez maga daje magowi samą rudę, a mapa ze znakiem nie dostaje rzeczy z rudy żadną drogą. | 24, 25 |
| 8 | D-477, changed (a pointer) and D-956, new | the cycle's | The ore of a list is brought out apart from the rest, from maps with ore played by the craftsman, and joined to the stock. | Rudę z listy przyrząd zdobywa osobno, na mapach z rudą granych rzemieślnikiem, i dołącza do zapasu. | 25 |
| 9 | D-131, changed | row 2 | Every act that zeroes the streak by a change of the program zeroes the count of extracted pieces. | Każda zmiana programu, która zeruje passę, zeruje też licznik wydobytych sztuk. | 13 |
| 10 | D-484, changed | row 2 | An ore that does not count leaves the backpack before one that counts. | Ruda, która się nie liczy, znika z plecaka przed tą, która się liczy. | 13 |
| 11 | D-474, changed | the cycle's | „Wyrzuć” takes a piece that does not count first, for extracted pieces too. | „Wyrzuć” bierze najpierw sztukę, która się nie liczy, także przy wydobytych. | 13 |
| 12 | D-133, changed | the cycle's | The header shows „Wydobyte tutaj: ruda {n}/{m}”; one condition asks for made or for extracted pieces, never both. | Nagłówek pokazuje „Wydobyte tutaj: ruda {n}/{m}”; jeden warunek prosi albo o zrobione, albo o wydobyte. | 15 |
| 13 | D-327, changed | the cycle's | The page of the map and the warning speak of extraction in words of their own. | Strona mapy i ostrzeżenie mówią o wydobyciu własnymi słowami. | 15 |
| 14 | D-302, changed | row 2 | On a map with ore the rule panel says „Zmiana zeruje passę i licznik wydobycia.”. | Na mapie z rudą panel reguł mówi „Zmiana zeruje passę i licznik wydobycia.”. | 15 |
| 15 | D-121, changed (the pickaxe and a pointer) and D-958, new | the cycle's | Ore, „Odłup” and the tree come with the revealed tile, the pickaxe with the first stone, the whetstone with the first ore. | Ruda, „Odłup” i drzewo przychodzą z odsłoniętym kafelkiem, kilof z pierwszym kamieniem, osełka z pierwszą rudą. | 12 |
| 16 | D-451, changed | row 8 | „Naostrz” sharpens the tool on the gear and takes the use of a whetstone from the backpack. | „Naostrz” ostrzy narzędzie, które postać ma na sobie, a osełkę bierze z plecaka. | 6, 14 |
| 17 | D-456, changed | row 9 | The pickaxe is held in the main hand though it is no weapon, so one is on the gear. | Kilof nosi się w ręce głównej, choć nie jest bronią, więc na sobie ma się jeden. | 6 |
| 18 | D-457, changed | row 9 | No extraction and no sharpening takes a pickaxe from the backpack by itself. | Odłupywanie, rozłupanie i ostrzenie nie biorą same kilofa z plecaka. | 6, 14 |
| 19 | D-469, changed | row 5, row 8 | The pickaxe and the whetstone are single pieces with uses alone; a map run counts how many ores were extracted on it. | Kilof i osełka są osobnymi sztukami i mają same użycia; przejście liczy rudy wydobyte na mapie. | 5, 6, 14 |
| 20 | D-472, changed | the cycle's | A number marked as fixed is not drawn and does not grow; a tool that shortens nothing has no such number. | Liczby oznaczonej jako stała gra nie losuje i nic jej nie podnosi; narzędzie, które nic nie skraca, nie ma liczby skrócenia. | 5, 6 |
| 21 | D-561, changed | row 8 | „Naostrz” sharpens the hatchet by 10 uses and the pickaxe by 20, with a stone first. | „Naostrz” oddaje toporkowi 10 użyć, a kilofowi 20, najpierw kamieniem. | 14 |
| 22 | D-562, changed | row 5, row 8 | „Wytrzymałe narzędzia” acts on the pickaxe, „Ostrzejsze narzędzia” does not, and no branch adds sharpenings to a whetstone. | „Wytrzymałe narzędzia” działają na kilof, „Ostrzejsze narzędzia” nie, a żadna gałąź nie dodaje osełce ostrzeń. | 6, 14 |
| 23 | D-495, changed | row 4 | There are twenty-two character skills, and „Wydobycie” has nine thresholds. | Umiejętności jest dwadzieścia dwie, a „Wydobycie” ma dziewięć progów. | 9 |
| 24 | D-496, changed | row 4 | The branches of „Wydobycie” open at levels 1, 1, 3, 4 and 6. | Gałęzie „Wydobycia” otwierają się na poziomach 1, 1, 3, 4 i 6. | 9 |
| 25 | D-145, changed (a pointer) | the cycle's | How a pickaxe wears stands in D-953. | Jak zużywa się kilof, mówi D-953. | 11 |
| 26 | D-467, changed (a pointer) and D-957, new | the cycle's | The player reads „Kilof — {n}/{limit} użyć” at the hand and in the chest, and „Osełka — {n}/{limit} użyć” in the chest. | Gracz czyta „Kilof — {n}/{limit} użyć” przy ręce i w skrzynce, a „Osełka — {n}/{limit} użyć” w skrzynce. | 19 |
| 27 | D-290, changed | the cycle's | „Odłup” and „Rozłup” stand in Zbieranie after „Obchód”. | „Odłup” i „Rozłup” stoją w grupie Zbieranie po „Obchodzie”. | 8, 19 |
| 28 | D-363, changed | the cycle's | The price of „Odłup” is uses of the pickaxe, of „Rozłup” one pickaxe, of „Naostrz — Kilof” one stone. | Ceną „Odłup” są użycia kilofa, „Rozłup” cały kilof, a „Naostrz — Kilof” jeden kamień. | 16 |
| 29 | D-380, changed | the cycle's | „Odłup”, „Rozłup” and „Naostrz — Kilof” name their reasons in a set order, the hand first. | „Odłup”, „Rozłup” i „Naostrz — Kilof” podają powody w stałej kolejności, najpierw rękę. | 11, 14 |
| 30 | D-466, changed | the cycle's | Zbocze — żleb and its rung stand after Las — wilczy trop II and before Las — matecznik. | Zbocze — żleb i jego szczebel stoją po Las — wilczy trop II, a przed Las — matecznik. | 20, 29 |
| 31 | D-540, changed | the cycle's | The pickaxe is seen in the hand as a weapon is. | Kilof widać w ręce tak jak broń. | 17 |
| 32 | D-720, changed | the cycle's | At „Odłup” and „Rozłup” the character works with the pickaxe at the prop of the ore. | Przy „Odłup” i „Rozłup” postać pracuje kilofem przy skale z rudą. | 18 |
| 33 | D-622, changed | the cycle's | Each landscape leaves room for eight props. | Każdy krajobraz zostawia miejsce na osiem rekwizytów. | 7, 20, 29 |
| 34 | D-479, changed | the cycle's | Making a pickaxe or a whetstone grows „Wytwarzanie narzędzi”, and extraction grows „Wydobycie”. | Robienie kilofa i osełki rozwija „Wytwarzanie narzędzi”, a wydobycie rozwija „Wydobycie”. | 9 |
| 35 | D-365, changed | the cycle's | The icon of the ore flies at the end of a successful extraction. | Po udanym odłupaniu albo rozłupaniu leci ikona rudy. | 18 |
| 36 | invariant `trip-plan-progress`, changed | row 2 | An edit of the trip plan alone leaves the count of extracted pieces too. | Zmiana samego planu wyprawy nie rusza też licznika wydobytych sztuk. | 13 (its new test) |

Entries outside the plan's rows, changed because what the rows say made them untrue or incomplete. All are `the cycle's`:

| Entry | Meaning (en) | Znaczenie (pl) | Slice |
|---|---|---|---|
| D-318 | The character walks to the prop of the ore for „Odłup” and „Rozłup”. | Do „Odłup” i „Rozłup” postać podchodzi do skały z rudą. | 18 |
| D-366 | A missed „Odłup” raises dust as a missed „Zbierz” does. | Chybione „Odłup” wzbija kurz jak chybione „Zbierz”. | 18 |
| D-367 | „Odłup” and „Rozłup” count as gatherings for the effects of the scene. | „Odłup” i „Rozłup” liczą się w efektach sceny jak zbieranie. | 18 |
| D-306 | The targets of „Odłup” and „Rozłup” carry the note „leży na tej mapie”. | Cele „Odłup” i „Rozłup” mają dopisek „leży na tej mapie”. | 19 |
| D-289 | „Odłup” and „Rozłup” stand greyed with no known target; ore is no target of „Zbierz”. | „Odłup” i „Rozłup” są wyszarzone bez znanego celu; ruda nie jest celem „Zbierz”. | 19 |
| D-340 | The chronicle writes „Kilof pękł” and „Osełka pękła”. | Kronika pisze „Kilof pękł” i „Osełka pękła”. | no slice named |
| D-930 | The badge of the main hand gives the uses a pickaxe has left. | Plakietka ręki głównej podaje, ile użyć zostało kilofowi. | nearest 19 |
| D-487 | The line „Skąd” of the ore names „Odłup” and „Rozłup”, not „Zbierz”. | Wiersz „Skąd” przy rudzie wymienia „Odłup” i „Rozłup”, nie „Zbierz”. | no slice named |

**For the plan:** I found no slice that names D-340 (the two entries of the chronicle) or D-487 (where the ore comes from) as its work. The planner or the slices of the view have to take them, or their pairs stay for good. Search used: these numbers, "chronicle", "pękł" and "Skąd" in `plan.md`, none found. Slice 11 gives the event of the broken piece, so the chronicle may only need its test.

## Pairs of examples

Each part a later slice's test holds is named in *Verification* as unchecked, with a pair of examples for now; the return step takes those out. Two examples I added stand for parts no slice's test is planned to hold:

- D-474, violates: "the chest showing the pieces of a kind by their numbers" (an order the old description of tests named and no line `decision:` quotes).
- D-720, complies: "a craftsman at the rock with ore, turned to it, working with the pickaxe"; violates: "„Odłup” shown at the campfire or with a hammer in the hand" (what a movement looks like).

## Changes in files

- `foundations/decisions.md` +351 −462; `foundations/invariants.md` +1 −1.
- 33 test files, comment lines `decision:` only: 80 quotations follow the reworded sentences of D-121, D-131, D-136, D-290, D-302, D-306, D-438, D-451, D-467, D-469, D-474, D-484, D-495, D-561, D-562, D-622, D-930, D-982 and others altered. No test changes what it does, and none was weakened. **The request has to name them** (WAY-03), and say for `trip-plan-progress` that its sentence now also covers extracted pieces while its test `tests/sim/trip.test.mjs` is as it was; slice 13 adds the test.
- Until the slices change the code, the reworded quotations of these tests say more than the tests check (extracted pieces, twenty-two skills, eight props). The entries name those parts as unchecked.

## Choices made here

- Entries at the limit of 600 words (D-477, D-121, D-145, D-467) got a pointer, and the new part an entry of its own (D-956, D-958, D-953, D-957). Not taken: cutting older sentences to make room.
- D-121 lost the clause ", which comes with the first finished „Zapal”"; its first paragraph already says so. D-467 lost a list of places that the same paragraph names before. D-145 was tightened by three words.
- The descriptions `tests:` left every decision whose sentences or checks I touched, as the element's rule asks.
- D-562: its question no longer says "four trees", since the craftsman has a fifth.
- D-472 narrows D-470 and D-471 (a fixed number is neither drawn nor raised), so those two entries stay as they are.
- D-305 stays: its word "gather" already covers taking a material from a tile, and slice 11 makes the fault marks read it so.
- The numbers of the task stand in the entries as starting values of the data (D-18); where the tuning moves one, the slice that moves it changes the entry.

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 0, 0 errors.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors; one listed line, `trip-plan-progress` as above.
- `npx prettier --check` on the changed test files: exit 0. `node --check` on each: exit 0. `git diff --cached --check`: nothing.
- Not run: any test, the full gate. Only comments of tests changed.

## Own-work check

Compared each row with its entry, read every *Verification* and most changed binding texts again after the edit. Corrected on the way: „Wytrzymałe narzędzia” in full gives 15 uses and not 20; relations that pointed at each other in both directions; five quotations that a cut clause had broken.

## Reaches beyond the dispatch

The eight entries outside the plan's rows, and the comment lines of the 33 test files. Nothing pushed.

## Other places that still state what I altered (not changed)

- `guidelines/styleguide-browser-view.md:984` — two sentences of the rule panel, now three (slice 15); `:1147` — words of wear with no pickaxe or whetstone (slice 19); `:1186`, `:1188` — „do zrobienia”, „Zrobione tutaj” alone (slice 15); `:1294` — seven props, now eight (slice 7).
- `.claude/skills/loop2-scene-art/SKILL.md:564` and `.agents/skills/loop2-scene-art/SKILL.md:564` — room for seven props; `:284`, `:293` of both — the movements of a gathering and of other actions.
- `.claude/skills/loop2-balance/SKILL.md:552` and its copy in `.agents/` — a rung refuses an item made there that its opener does not ask for; says nothing of extracted pieces.
- `AGENTS.md` — the list of decisions whose curves, tiers and prices need a measurement names D-495 and D-496 but not D-954, the prices of the new tree.
- Titles of tests: `tests/sim/data.test.mjs:1160` ("the seven resources"), `tests/view/scene-landscape.test.mjs:407` ("the seven props").
- Comments: `src/browser/sim/data/items.ts:181`, `src/browser/sim/mending.ts:30` and `:51`, `src/browser/sim/data/actions.ts:597` — sharpening in a pocket and by a piece alone; `src/browser/sim/data/maps.ts:95` — items made there; `src/browser/view/rule-picks.ts:95` — the actions that seek on the map.

## Searches

- Found: "seven props", "siedem rekwizytów", "twenty-one", "seven resources", „Naostrz” in guidelines, skills and `src`.
- Not found outside the foundation and the tests: a text on which maps give stock to the mage ("measured only with", "other archetypes than the mage") — unclear whether `loop2-balance` says it in other words; the slices 24 and 25 change the instrument and see it.

## Unread material

Of the plan, slices 25 to 29 and the last ones were read in part. Glossary and D-22, D-548, D-775, D-448, D-952 stay unchanged, as the spec says.

## Working copies

`.runs/foundation` held my scripts and lists; removed at the end. No other copy was made. No walk: no behaviour of the product changes.

## After the report: D-954 in AGENTS.md

Asked by the orchestrator, not done, no commit. `CLAUDE.md` of this repository only imports `AGENTS.md`, so the edit changes the standing instructions of agents, and a message of an agent cannot authorize that; it needs the user's own word.

The change to approve, in the paragraph that begins "A change of the curves of practice, the tiers of the branches or the prices of the branches":

- Before: `D-581, D-772, D-793)`
- After: `D-581, D-772, D-793, D-954)`

After the edit, `python -B .the-way/instruction-files/check_instructions.py` has to report no error; it was not run here, since nothing changed.
