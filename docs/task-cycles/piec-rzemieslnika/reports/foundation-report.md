# Report: the foundation entries of the plan

- Status: done, nothing blocked.
- Commits: f83fed70, the entries of the plan, 1434d3ff, ten decisions the plan does not name, and 8dd2fa8e, the heading of D-379; each holds `foundations/decisions.md` alone. No code, no test, no invariant, no glossary term.
- Checks on 1434d3ff and on 8dd2fa8e: `python -B .the-way/elements/common/foundation_check.py` 0 errors, with and without `--skip-test-citations`. Checks on f83fed70: `python -B .the-way/elements/common/foundation_check.py` 0 errors, with and without `--skip-test-citations`; `python -B .the-way/instruction-files/check_instructions.py` 0 errors, 0 warnings; `python -B -m unittest tests.quality.test_function_and_file_size` OK. Not run: `npm test`.
- Entries of the plan: 9 new (D-993 to D-1001), 21 changed; the other two commits are under „Changed outside my Change”. All 33 rows of the plan are answered: 29 by an entry written or changed, 4 (rows 15, 17, 19 and 25) by an entry that already says it, left as it was.
- The numbers are the plan's starting ones; slice 34 corrects those the tuning moves.

## Not confirmed by the human

Settlements 3, 4 and 5 of the task rest on answers of the day's adviser that the human has not confirmed. They stand in D-479 (row 3), D-956 (row 4) and D-997 (row 5), and the *Rationale* of each says so. The answers „1 a, 2 a, 3 tak, 4 tak, dokument przyjęty” stand in the task among the adviser's unconfirmed answers too; what they decide in D-994, D-995 and D-996 (which swords „Przekuj” takes, that the old branches do nothing at a furnace or to the sword, the names, costs and times) rests on them. Those three entries do not say so in their text.

## The entries

„Mark” is the mark of the foundation step; „row” in it is the row of *Settlements to record*. The settlement a „the cycle's” entry holds is named with it, since the entry adds parts from *To do* and the plan that the settlement does not give.

| Entry | Plan row | Mark | Meaning in English | Znaczenie po polsku |
|---|---|---|---|---|
| D-993 (new) | Foundation entries, row 1 | the cycle's; holds settlement 1 whole | A furnace stands on one fixed tile, seen from the entry; „Idź — piec” works from the first minute, and the tile is revealed as any other. | Piec stoi na stałym kafelku i widać go od wejścia; „Idź — piec” działa od pierwszej minuty, a kafelek odkrywa się jak każdy inny. |
| D-994 (new) | Foundation entries, row 2 | the cycle's; holds settlement 2 whole | The craftsman lights and feeds the furnace, and a thing of the furnace is made, straight from ore, only at one that burns long enough. | Piec trzeba rozpalić i podtrzymywać, a rzecz z pieca powstaje wprost z rudy, tylko gdy piec pali się dość długo. |
| D-995 (new) | Foundation entries, row 3 | the cycle's | The five branches of „Praca przy piecu”, their effects and prices, the embers and the turning of a worn sword into 3 ores. | Pięć gałęzi „Pracy przy piecu”, ich działanie i ceny, żar oraz zamiana zużytego miecza w 3 rudy. |
| D-996 (new) | Foundation entries, row 4 | the cycle's | The sword: 6 ores and a rope, 40 minutes, damage 18, 40 blows, for both characters; what acts on it and what does not. | Miecz: 6 rud i sznur, 40 minut, 18 obrażeń, 40 ciosów, dla obu postaci; co na niego działa, a co nie. |
| D-997 (new) | Foundation entries, row 5 | row 5 | A map with a furnace asks for a time of survival too. | Mapa z piecem wymaga też przetrwania określonego czasu. |
| D-479 | Foundation entries, row 6 | row 3 | Everything done at a furnace grows „Praca przy piecu” alone, the making of the sword included. | Wszystko, co robi się przy piecu, uczy tylko pracy przy piecu, także robienie miecza. |
| D-956 | Foundation entries, row 7 | the cycle's; holds settlement 4 whole | Each run for the mage's ore starts with the stock of the ore map's own measurement; only ore enters the mage's stock and the report counts the runs for the supplies. | Każde przejście po rudę dla maga zaczyna się z zapasem z własnego pomiaru tej mapy; do maga trafia tylko ruda, a raport dolicza przejścia na zapas. |
| D-24 | Foundation entries, row 8 | the cycle's | A map's data may hold one furnace and its tile. | Dane mapy mogą mieć jeden piec i jego kafelek. |
| D-118 | Foundation entries, row 9 | the cycle's | The first entry onto a map with a furnace is among what reveals. | Pierwsze wejście na mapę z piecem też odkrywa nowe rzeczy. |
| D-998 (new) | Foundation entries, row 10 | the cycle's | What the first entry onto a map with a furnace and the first lighting bring into the Understanding. | Co wnosi do Zrozumienia pierwsze wejście na mapę z piecem, a co pierwsze rozpalenie pieca. |
| D-121 | Foundation entries, row 10 | the cycle's | Points to D-998, and the first sword crafted brings „Zaklnij płomykiem” as other weapons do. | Odsyła do D-998, a pierwszy zrobiony miecz wnosi „Zaklnij płomykiem” jak inne bronie. |
| D-71 | Foundation entries, row 11 | the cycle's | The burning of the furnace and its embers keep the campfire's place in a game minute, in combat too. | Palenie pieca i żar mają w minucie gry to samo miejsce co ognisko, także w walce. |
| D-58 | Foundation entries, row 12 | the cycle's | A burning furnace warms by 0.5 °C a minute, together with a campfire; „Ciepły posiłek” works at a campfire alone. | Palący się piec grzeje o 0,5 °C na minutę, razem z ogniskiem; „Ciepły posiłek” działa tylko przy ognisku. |
| D-560 | Foundation entries, row 13 | the cycle's | The flint lights the furnace too, without the branches of „Krzesanie ognia”. | Krzesiwo rozpala też piec, bez gałęzi „Krzesania ognia”. |
| D-451 | Foundation entries, row 14 | the cycle's | „Rozpal — piec” takes the flint, and „Przekuj — miecz” the sword, from the backpack. | „Rozpal — piec” bierze z plecaka krzesiwo, a „Przekuj — miecz” miecz. |
| D-469 | Foundation entries, row 16 | the cycle's | The sword is kept piece by piece and marked for no repair, binding, sharpening or patching. | Miecz liczy się sztuka po sztuce i nie ma znaku naprawy, wiązania, ostrzenia ani łatania. |
| D-144 | Foundation entries, row 18 | the cycle's | „Uderz” names the sword too. | „Uderz” obejmuje też miecz. |
| D-495 | Foundation entries, row 20 | the cycle's | The curve of „Praca przy piecu”, and the making of the sword grows none of the three skills of making. | Progi „Pracy przy piecu”; robienie miecza nie rozwija żadnej z trzech umiejętności wytwarzania. |
| D-496 | Foundation entries, row 21 | the cycle's | The levels of the five new branches: 1, 1, 3, 4 and 5. | Poziomy pięciu nowych gałęzi: 1, 1, 3, 4 i 5. |
| D-999 (new) | Foundation entries, row 22 | the cycle's | The prices the actions at a furnace and the making of the sword show. | Ceny, które pokazują czynności przy piecu i robienie miecza. |
| D-380 | Foundation entries, row 23 | the cycle's | The reasons of the furnace stand before a lack in the backpack, in a given order. | Powody dotyczące pieca stoją przed brakiem w plecaku, w ustalonej kolejności. |
| D-290 | Foundation entries, row 24 | the cycle's | The group and the place of each new action and condition in the pick. | Grupa i miejsce każdej nowej czynności i warunku w wyborze. |
| D-466 | Foundation entries, row 26 | the cycle's | Zbocze — stary piec stands right after Zbocze — żleb II and before Las — matecznik. | Zbocze — stary piec stoi zaraz po Zbocze — żleb II, a przed Las — matecznik. |
| D-1000 (new) | Foundation entries, row 27 | the cycle's | „Teren” of the page of a map names the furnace, and a furnace gives no „Ktoś tu jest”. | „Teren” na stronie mapy wymienia piec, a piec nie daje znaku „Ktoś tu jest”. |
| D-19 | Foundation entries, row 28 | the cycle's | The drawing shows the furnace from the entry, also on a tile not revealed, with no number. | Rysunek mapy pokazuje piec od wejścia, także na nieodkrytym kafelku, bez liczb. |
| D-540 | Foundation entries, row 29 | the cycle's | The sword is held by its hilt in every movement and never seems to hang before the figure. | Miecz jest trzymany za rękojeść w każdym ruchu i nie wygląda, jakby wisiał przed postacią. |
| D-316 | Foundation entries, row 30 | the cycle's | The scene shows the furnace on its tile, burning or cold, beside a campfire that may stand there. | Scena pokazuje piec na jego kafelku, palący się albo zimny, obok ogniska, które może tam stać. |
| D-622 | Foundation entries, row 31 | the cycle's | The layout of a map with a furnace keeps the furnace's place clear. | Układ mapy z piecem zostawia wolne miejsce na piec. |
| D-720 | Foundation entries, row 32 | the cycle's | At the actions of a furnace the character goes to it, faces it and works there. | Przy czynnościach pieca postać idzie do niego, zwraca się ku niemu i tam pracuje. |
| D-1001 (new) | Foundation entries, row 33 | the cycle's | The instrument makes a sword from the stock only on maps after the first map with a furnace. | Przyrząd robi miecz z zapasu tylko na mapach stojących za pierwszą mapą z piecem. |

## Changed outside my Change

The plan's table names none of these eleven decisions. They were changed in 1434d3ff, and D-379 in 8dd2fa8e, on the orchestrator's instruction, since no slice changes `foundations/decisions.md` for them. Mark: the cycle's, all eleven.

| Entry | Meaning in English | Znaczenie po polsku |
|---|---|---|
| D-774 | The sword is thrown by the rules of the other weapons kept piece by piece. | Mieczem rzuca się tak jak innymi broniami liczonymi po sztuce. |
| D-562 | No branch of „Wytwarzanie broni” does anything to the sword, „Ostra krawędź” included. | Żadna gałąź „Wytwarzania broni” nie działa na miecz, także „Ostra krawędź”. |
| D-318 | For the actions of a furnace the character goes to the furnace, and with „Idź — piec” to the right edge. | Do czynności przy piecu postać idzie do pieca, a przy „Idź — piec” do prawej krawędzi. |
| D-376 | „Czas palenia pieca” takes the numbers of „Czas palenia ogniska” and reads 0 where no furnace burns; the question names the furnace. | „Czas palenia pieca” ma liczby „Czasu palenia ogniska”, a bez palącego się pieca wynosi 0. |
| D-344 | The chronicle writes „Piec wygasł” in the kind „Świat”. | Kronika pisze „Piec wygasł” w rodzaju „Świat”. |
| D-348 | The going out of the furnace is an event of the simulation. | Wygaśnięcie pieca jest zdarzeniem symulacji. |
| D-416 | The furnace stands among the items of Wiedza. | Piec stoi wśród przedmiotów w Wiedzy. |
| D-487 | The furnace has a description in its row, and its numbers are computed from the data. | Piec ma opis w swoim wierszu danych, a jego liczby gra liczy z danych. |
| D-443 | „Idź — piec”, „Rozpal — piec” and „Rozdmuchaj — piec” are kinds of their own; „Dołóż do pieca” and „Przekuj” take targets. | „Idź — piec”, „Rozpal — piec” i „Rozdmuchaj — piec” to osobne rodzaje czynności, a „Dołóż do pieca” i „Przekuj” mają cel. |
| D-455 | The actions of a furnace take nothing from the gear. | Czynności przy piecu nie biorą niczego z ekwipunku na postaci. |
| D-379 | The question names D-995 among the decisions that give effects and prices of branches elsewhere; the heading alone changed. | Pytanie wymienia D-995 wśród decyzji, które podają działanie i ceny gałęzi gdzie indziej; zmienił się tylko nagłówek. |

- In my own entries D-996 and D-720 one relation each changed from „narrows” to „derives from” (see „Precedences recorded”).
- Left as it is: D-367. It shuts the effect out at every action that takes pieces out of the backpack, and „Przekuj” takes the sword out of it, as the three actions of the fire take their fuel, sticks or flint. So its sentence stays true and complete; „Rozbierz — ognisko” is named there only because it takes nothing out.
- The descriptions `tests:` of D-344, D-348, D-443 and D-774 are gone, compared with the names and the lines `decision:` of their tests. Each of the ten changed in 1434d3ff names its new part as unchecked, with a pair of examples, until a test of its slice holds it; the pairs for older parts are those that stood there.
- D-416 stands at 600 words exactly, with no room for a further sentence.

## Rows already said, with no change

- Foundation entries, row 15 — D-456. It leaves the place of each item to the data and refuses a list of the items in the decision („a second copy of the data”). That the sword fits the main hand stands in D-996.
- Foundation entries, row 17 — D-472. Its sentences on the draw and on the bonus of the skill the making grows cover the sword, whose skill D-479 now gives. D-996 names the numbers and the skill.
- Foundation entries, row 19 — D-792. It names „the weapons the game's data mark for it, each weapon kept piece by piece” and lists none. The one list of such weapons stands in D-121, which now names the sword.
- Foundation entries, row 25 — D-988. It lists no condition and leaves the suggestions to the game's data.

## Rows written as a new decision, because the entry named could not hold them

The limit is 600 words of binding sentences in an entry; the counts are those before this step.

- Row 10 — D-121 (585 words) keeps a pointer and D-998 holds the events.
- Row 22 — D-363 (596 words) is unchanged and D-999 derives from it.
- Row 27 — D-327 (599 words) is unchanged and D-1000 derives from it.
- Row 33 — D-477 (599 words) is unchanged and D-1001 narrows it.
- D-144 now stands at 600 words exactly and D-121 at 598: neither takes a further sentence.

The new decisions stand at the end of these sections: D-993 and D-997 „Maps: their content, time and solving”, D-994 „Gathering, campfire and backpack”, D-995 „Character skills and nature energy”, D-996 „Catalog of items”, D-998 „Discovery and the Understanding”, D-999 „Rule panel and the signs of a rule”, D-1000 „Screen Mapy and Siedziba”, D-1001 „Balance measurement”.

## Precedences recorded

- D-1001 narrows D-477, which makes a named thing on any measured map. Task, To do 9: „Przyrząd robi miecz z zapasu dla postaci, której program go wymienia, i tylko na mapach, które stoją w danych za pierwszą mapą z piecem.”

Two more stood in f83fed70 and are gone in 1434d3ff, since the decision they went against now names the case itself: D-996 and D-720 now derive from D-562 and D-318.

- D-562 now says that no branch of „Wytwarzanie broni” does anything to the sword. Task, To do 5: „„Napraw”, „Odnów” i gałęzie „Wytwarzania broni”, także „Mocne wiązanie”, na miecz nie działają”.
- D-318 now says that the character goes to the furnace for its actions. The task gives only the movement (To do 8): „Akcje przy piecu mogą używać ruchu i młotka z „Wytwórz” (D-720).” The place is the plan's, slice 21: „The figure goes to the furnace”. No text the human accepted gives it, so it is one to show at the merge.

## Sentences kept because a test quotes them

Tests cite these sentences word for word, and this step changes no test, so the sword or the furnace stands in a sentence beside each and not in it: D-144 (the list of weapons), D-121 (the weapons that can be enchanted), D-451 („No other action uses such a piece of the backpack.”), D-479 (its first sentence), D-495 („The twenty-two character skills …”; the heading no longer gives a number, and „Praca przy piecu” is the twenty-third). A slice that touches those tests may join the sentences.

## Verification

- The descriptions `tests:` are gone from D-19, D-24, D-58, D-71, D-118, D-144, D-316 and D-560, compared with the names and the lines `decision:` of their tests; the test bodies were read only in part. Parts with no such line were named as unchecked: in D-560 which archetype lights with what and that the campfire stays open to every archetype with its skill; in D-144 that the bought branch alone opens „Ucisk” while „Opatrz” stays out of combat.
- Every entry written or changed carries a pair of examples for its new part until the test of its slice holds it with a line `decision:`. The return step then removes what the tests hold.
- Examples added for older parts that no slice of the plan names, word for word:
  - D-560, complies: „a mage lighting its campfire with nature energy while a flint lies in its backpack”; violates: „a craftsman refused „Zasil” because its archetype has no nature energy”.
  - D-144, violates: „„Ucisk” carried out by a character that has not bought its branch”.

## Other places that state what changed

In `foundations/decisions.md`:

- D-327, D-363 and D-477 — hold no pointer to D-1000, D-999 and D-1001, for want of room.

Outside the decision log:

- `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md` — „The ore of the mage's stock” (the supplies and the count of runs), „The craftsman's things” (on which maps a thing is made) and the order of the maps: slice 34 changes them. The list of what an overlay takes (`CAMPFIRE` and the others) needs `FURNACE` after slice 28, and slice 34 does not name it.
- `.claude/skills/loop2-scene-art/SKILL.md` and its copy in `.agents/` — what a layout keeps clear and the files of the map rows: slice 35 changes them. The sentence that „Idź” and „Idź — ognisko” share a movement needs „Idź — piec”, and slice 35 does not name it.
- `guidelines/coding-content-data.md` — its table of data files has rows for `campfire.ts`, `branches-of-extraction.ts` and `map-rows-ore.ts`. The new data files (`furnace.ts`, `map-rows-furnace.ts` and any file of the new branches) need rows, and no slice has this file under *Change*.
- `guidelines/styleguide-browser-view.md` — the layers of the scene name the props and the campfire and no furnace; slice 18 has the file under *Change*.
- `foundations/glossary.md`, „extinguished campfire” — stays true.

## Working copies

`.runs/foundation/` held my scripts, extracts of the log and two whole copies of it, and, for the second commit, the scripts of its edit and an extract of the log; removed both times.
