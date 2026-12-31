# Report: foundation-2 (Slice 34)

**Status:** done with concerns

**Commit:** `35f5c3f51` - docs: :memo: record the round with two turns and reactions

Files (added/removed lines): `foundations/decisions.md` 257/175 · `foundations/glossary.md` 7/1 · `foundations/invariants.md` 3/3 · `tests/sim/gear-wear.test.mjs`, `tests/sim/loot.test.mjs`, `tests/sim/opponent-prepares.test.mjs`, `tests/view/character-skills.test.mjs`, `tests/view/knowledge-lines.test.mjs` 1/1 each (the `decision:` line alone).

## Entries

Mark: `row n` = the row n of the task's Settlements to record; `cycle` = the cycle's. "PFE n" = plan, Foundation entries, row n. Sections of the new decisions: D-1260 to D-1262 end of "Combat", D-1263 end of "How a program runs", D-1264 end of "Screen of a map run and the end-of-run window".

| Entry | PFE | Mark | Meaning (English) | Znaczenie (po polsku) |
|---|---|---|---|---|
| D-1260 (new) | 1 | row 2, cycle | An action of a fight uses up the one resource of the archetype; an action it does not reach is passed over; resources return at the end of a round. | Czynność walki zużywa jeden zasób zawodu; na którą nie starcza, ta jest pomijana; zasoby wracają na koniec rundy. |
| D-1261 (new) | 2 | row 3 | Only a dodge is drawn, from seed, attack minute, round and side. | Losuje się tylko unik, z ziarna przejścia, minuty napaści, rundy i strony. |
| D-1262 (new) | 3 | rows 4 and 13, cycle | A creature defends against „Uderz” and „Kopnij” while it has the stamina; a dodged blow does nothing but costs; a counterattack is a blow of the creature. | Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki ma siły; cios uniknięty nic nie robi, ale kosztuje; kontratak jest ciosem zwierzęcia. |
| D-1263 (new, narrows D-23) | 4 | row 9, cycle | One list of rules; the turn decides which rules act; a caption says whose turn. | Jedna lista reguł; tura decyduje, które reguły działają; podpis mówi, czyja to tura. |
| D-1264 (new, narrows D-311) | 5, and the sentences of 19, 20, 21 | cycle | Stamina stands in the body row in a fight, the creature's row under it; cell and explanation. | Wytrzymałość stoi w wierszu ciała w walce, pod nim wiersz zwierzęcia; komórka i objaśnienie. |
| D-140 | 6 | row 1, cycle | A round is an announcement and two turns with reactions. | Runda to zapowiedź i dwie tury z reakcjami. |
| D-1240 | 7 | row 5, cycle | Blows only, new numbers, defences, fox easiest and bear hardest. | Same ciosy, nowe liczby, obrony; lis najłatwiejszy, niedźwiedź najtrudniejszy. |
| D-1242 | 8 | row 10, cycle | The third pick is „obronę”; it may hold with the kind of blow. | Trzeci wybór to „obronę”; może być spełniony razem z rodzajem ciosu. |
| D-1243 | 9 | row 11, cycle | Two signs side by side; a new kind of defence gets none by itself. | Dwa znaki obok siebie; nowa obrona nie dostaje znaku z automatu. |
| D-144 | 10 | cycle | „Odskocz” is a 70 % reaction to any blow; „Kontra” at each success; „Iskra” 12. | „Odskocz” to reakcja z szansą 70 % na każdy cios; „Kontra” po każdym udanym; „Iskra” 12. |
| D-146 | 11 | cycle | The limit counts 40 rounds. | Limit liczy 40 rund. |
| D-147 | 12 | cycle | The paragraph tells the defence, the reactions and the two dodge failures. | Akapit mówi o obronie, reakcjach i dwóch rodzajach nieudanego uniku. |
| D-141 | 13 | cycle | An edit leaves the dodge draws; the turns take the energy of other actions too. | Zmiana programu nie rusza losowań uniku; tury zabierają też energię innych czynności. |
| D-143 | 14 | cycle | The first attack brings „Wytrzymałość”. | Pierwsza napaść odkrywa „Wytrzymałość”. |
| D-151 | 15 | cycle | What „Wytrzymałość” compares and when conditions are read. | Z czym porównuje „Wytrzymałość” i kiedy czyta się warunki. |
| D-175 | 16 | cycle | „Uderz”, „Rzuć”, „Odskocz” take nature energy. | „Uderz”, „Rzuć”, „Odskocz” zabierają energię natury. |
| D-177 | 17 | cycle | An unaffordable action of a fight is passed over with its reason. | Czynność walki, na którą nie starcza, jest pomijana z powodem. |
| D-178 | 18 | cycle | The stamina cell stands in a fight alone. | Komórka wytrzymałości stoi tylko w walce. |
| D-193 | 22 | cycle | A dodge has effect when any blow missed by it. | Unik działa, gdy chybił dowolny cios. |
| D-290 | 23 | cycle | Place of „Wytrzymałość” in Ciało. | Miejsce „Wytrzymałość” w grupie Ciało. |
| D-309 | 24 | cycle | The defence rule stands on `rule-winning` too. | Reguła obrony też stoi na `rule-winning`. |
| D-335 | 25 | cycle | „Potem” names the rule of the character's turn. | „Potem” nazywa regułę z tury postaci. |
| D-379 | 26 | row 8 | „Rozbłysk” makes „Iskra” take stamina. | Z „Rozbłyskiem” „Iskra” zabiera siły. |
| D-498 | 27 | row 7, cycle | „Kopnij” alone throws nothing over; „Podcięcie” and „Kontra” restated. | „Kopnij” samo nie przewraca; nowe „Podcięcie” i „Kontra”. |
| D-770 | 28 | row 14 | Every tree has a branch that is no number. | Każde drzewo ma gałąź, która nie jest liczbą. |
| D-791 | 29 | cycle | No power acts at a dodged blow. | Moc nie działa przy unikniętym ciosie. |
| D-774 | 30 | cycle | A throw always hits. | Rzut zawsze trafia. |
| D-581, D-582 | 31 | cycle | Examples name „Podcięcie”. | Przykłady mówią o „Podcięciu”. |
| D-830 | 32 | row 12 | A turn lasts 1 second, two a round. | Tura trwa 1 sekundę, dwie w rundzie. |
| D-831 | 33 | cycle | The round opens with the announcement; a turn shows an action and its reaction. | Runda zaczyna się zapowiedzią; tura pokazuje czynność i reakcję. |
| D-388 | 34 | row 6 | Fox on Las - głębiej, wolf on Las - jar. | Lis na Las - głębiej, wilk na Las - jar. |
| D-327, D-328 | 35 | cycle | Examples name the fox. | Przykłady mówią o lisie. |
| D-1244 | 36 | cycle | New sentence above a carried game. | Nowe zdanie nad przeniesioną grą. |
| D-22 | 37 | cycle | The draw of a dodge is a kind of its own. | Losowanie uniku to osobny rodzaj. |
| D-487 | 38 | cycle | The description of „Odskocz” gives its chance. | Opis „Odskocz” podaje szansę. |
| glossary: combat turn (changed), round of a fight (new) | 39 | cycle | A turn is one side's action and the reaction; a round is announcement and two turns. | Tura to czynność jednej strony z reakcją; runda to zapowiedź i dwie tury. |
| invariant program-rule-pick | 40 | cycle | The pick in each turn of a fight takes its own rules. | Wybór w każdej turze walki bierze własne reguły. |
| D-1021 | 41 | cycle | The breastplate and shield lower a counterattack. | Napierśnik i tarcza obniżają kontratak. |

## Concerns for the orchestrator

1. **D-337, D-311 and D-450 are not edited** (PFE 19, 20, 21). Their binding text stands at 591, 599 and 595 words, and the sentences do not fit; they are written in D-1264, as the slice's Goal allows. None of the three says anything untrue after it.
2. **D-1241 stays current until Slice 33** and its sentence „at another move „Kopnij” only wounds” goes against D-1262, by which a kick takes stamina. Under D-1240 no creature has a guard; no precedence is recorded, because a reference to D-1241 would have to be removed by Slice 33.
3. **D-833** keeps the example „one that „Kopnij” toppled” (now untrue without „Podcięcie”); the plan says D-833 stays. Place: `foundations/decisions.md`, D-833, *Verification*.
4. **D-20, D-23 and D-92** speak of the pick „before the character's action in each combat turn” and were not changed; with the new meaning of „combat turn” they do not say the pick of the defence. D-1263 narrows D-23.
5. **Not settled by the plan:** on a map with those fed (D-311) they and the creature's row both stand „right under the body row”; D-450 puts an open explanation there too. The order of the creature's row against these is recorded nowhere.
6. **Listed line of the check:** `program-rule-pick` reads `test`, its sentence changed and no file citing it changed (`tests/sim/combat.test.mjs`, `tests/sim/program-rule-pick.test.mjs`); the request has to name it with the new sentence.
7. The `tests:` descriptions of D-146 and D-177 are removed, as the decisions' template asks of a changed entry. I compared them with the `decision:` lines by searching the test names and lines, not by reading each test whole.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` on the base of the slice: exit 1, 131 errors.
- The same after the change: exit 1, 148 errors. Every added error is „the quotation stands in no binding sentence”, in a file a later slice changes: `tests/sim/combat-spells.test.mjs` (D-144, D-146; Slice 10), `tests/sim/effect-branches.test.mjs` (D-144; Slice 10), `tests/sim/combat.test.mjs` and `tests/sim/encounters.test.mjs` (D-146; Slice 9), `tests/sim/fight-turns.test.mjs` (D-1240, D-193, D-498, D-144; Slice 36), `tests/sim/gear-combat-wear.test.mjs` (D-140; Slice 11), `tests/view/scene-fight-frame.test.mjs` (D-831; Slice 22), `tests/view/scene-turn-looks.test.mjs` (D-831; Slice 17). The Goal's list of owners does not name `combat-spells`, `fight-turns` and `gear-combat-wear`; the plan's *Change* of Slices 10, 36 and 11 does.
- Lines `decision:` changed in this slice, files no later slice changes: `gear-wear.test.mjs:143` (D-140), `loot.test.mjs:311` (D-146), `opponent-prepares.test.mjs:69` (D-1242), `character-skills.test.mjs:337` and `knowledge-lines.test.mjs:184` (D-498). Their quotes pass the check.
- `git ls-files -z -- foundations | xargs -0 rg -n "avoided a strong blow|bounced off|in its guard"`: only D-1241.
- Own-work check: that no *Verification* names a test that does not exist and that the sentence limits hold; the foundation check reports no limit error (two it reported on the way, four sentences in a paragraph of D-388, D-178 and D-309, were fixed).
- No test and no build was run: the test files changed in comment lines alone.

## Other places that state what changed

Searched `foundations/`, `guidelines/` and `.claude/skills/` for „1.5 seconds”, „topple”, „combat turn”, „turn of combat”, „turn of a fight” and the old creature numbers; `foundations/` for the guard phrases and D-771 / D-1241. Changed: the entries above. Only named: D-20, D-23, D-92, D-833 (concerns 3 and 4), D-1241 (Slice 33). No current decision refers to D-771.

## Reaches, material, searches

- Reaches beyond the dispatch: plan passages of Slices 35, 36, 44, the Goal of Slice 42 and *Choices* (the place and values of the stamina cell, the caption); D-142 and D-771 whole; the list of headings of `foundations/decisions.md` (sections for new entries); the `SKILL.md` of the glossary and invariants elements and the decisions' `read.md`.
- Unread material: the other `read.md`, `decide_entry.md` and `write.md` files of the glossary and invariants skills.
- Searches not found or unclear: none.
- Working copies: `.runs/foundation-2/` (edit scripts and outputs of the check), removed. An empty stray file `.runs/foundation-2-dump.py`, made by a command I stopped, was removed too.

## Added or changed pairs of examples, word for word

### D-22

```
  - complies: the dodge of the second round of an attack drawn from the four inputs alone, the draws of attacks and gathering standing as they were
  - violates: a dodge drawn from the generator of attacks; a generator of dodges whose next number depends on the dodges before
```

### D-388

```
  - complies: a fox attacking on Las — głębiej IV and a wolf on Las — jar III
  - violates: a wolf left on a rung of Las — głębiej
```

### D-140

```
  - complies: a bear that „Podcięcie” threw over after it announced a crush still carrying the crush out, losing the next turn and then announcing the move that turn would have held
  - violates: a creature attacking before the character's turn of a round; a dodge that costs the character its action; a lost turn that skips a move of the sequence; an effect still on the creature in the next encounter
```

### D-144

```
  - complies: a successful „Odskocz” leaving the health whole at a leap and at a bite alike; „Uderz — Włócznia” dealing the damage of the spear piece in the main hand
  - violates: a successful „Odskocz” that only lowers a blow; „Odskocz” that costs nothing when it fails; „Kontra” wounding at a failed dodge; „Iskra” asking for a target; „Ucisk” carried out by a character that has not bought its branch
```

### D-146

```
  - complies: a round in which the character strikes in its own turn and dodges in the creature's turn
  - violates: a dodge that takes the action of the next round
```

### D-147

```
  - complies: a paragraph longer than the width of the chronicle going on onto further lines; after a death in the fight the paragraph still standing in the chronicle of the frozen screen; after a reload of a game whose map run ended in a death, the window holding the paragraph of the last encounter in its own section; a turn lost to „Podcięcie” and one lost to „Szron” both reading „{creature} traci turę”
  - violates: the paragraph cut off on one line; the paragraph gone from the chronicle at a death or a completion; the window after a load leaving out the paragraph the facts of the saved state give; a second list of instrumentals kept for the throw; a paragraph that names only the first move of the creature before the turns
```

### D-151

```
  - complies: a rule of „Zapas poniżej” 1 stick and „Kopnij” chosen in a turn while the backpack holds
    no stick
  - violates: a world condition read as false in combat, or read of the opponent; „Wytrzymałość co najmniej 0” holding outside a fight
```

### D-582

```
  - complies: „Szron” refused on a creature that „Podcięcie” threw over, the next rule acting
  - violates: „Zawierucha” cast on a creature that already loses turns
```

### D-774

```
  - complies: the multiplier read from the data of the action
  - violates: a wolf dodging a thrown knife; the multiplier written into the code of the simulation; „Rzuć” refused to a sword in the main hand
```

### D-1260

```
  - complies: a mage paying for a strike in a fight with nature energy and a craftsman with stamina; an item that raises the maximum of a character read where the maximum is read
  - violates: a character paying a strike with both resources; a cost written into the code of the fight; stamina coming back between the two turns of a round
```

### D-1261

```
  - complies: the same attack giving the same result of the dodge in its third round after a change of the program and after a reload
  - violates: a blow whose damage varies by a draw; a dodge drawn anew after the player changes a rule
```

### D-1262

```
  - complies: a bear hit by „Uderz” giving back its counterattack at once while its stamina reaches the cost; „Iskra” hitting a wolf that has the stamina to dodge
  - violates: a wolf dodging „Iskra” or a thrown knife; „Odskocz” avoiding a counterattack; a bear striking back at a kick
```

### D-177

```
  - complies: a program rule „Zapal — ognisko” passed over with 5 nature energy and the next program
    rule carried out, the rule still standing in the program and carried out once the energy has
    come back to 10; „Zapal — Pochodnia” passed over with 5 nature energy and carried out with 10
  - violates: a program rule of Płomyk taken out of the program, or switched off, for want of nature
    energy; a torch lit with 5 nature energy; a strike carried out by a character with less stamina than it costs
```

### D-178

```
  - complies: an archetype added to the data with no nature energy, whose characters have a body row of three values outside a fight with no change of the code of the row
  - violates: „Energia natury 0” or „Energia natury 100” in the body row of a craftsman; the cell left
    out where the number of the energy is zero, or by the name of an archetype in the code; the cell „Wytrzymałość” standing on a walk between tiles
```

### D-193

```
  - complies: a successful dodge of a bite or of a leap adding one practice to „Unik przed ciosem”; a kick that deals damage adding one practice to „Kopanie” in the turn it lands
  - violates: a failed dodge adding practice; a kick adding one practice for each point of damage it deals
```

### D-498

```
  - complies: a wolf that was preparing a dodge and was hit by the kick of a character with „Podcięcie” biting in this round and losing the next; a character with „Kontra” wounding a creature at a dodged bite
  - violates: a creature thrown over by the kick of a character without „Podcięcie”; a second rank of „Podcięcie”; a branch added in place of „Parowanie”
```

### D-581

```
  - complies: „Kruchy lód” adding to an „Iskra” on a creature that „Podcięcie” threw over; a blow of „Uderz” on such a creature dealing what it deals on any other
  - violates: „Kruchy lód” raising a blow of „Uderz”, or acting after „Szron” alone; a number of a branch written into the code of the simulation rather than into the data
```

### D-487

```
  - complies: the dried berry described as a filling snack for a longer trip, while the line „Skąd: Wytwórz (3 jagody)” comes from its recipe
  - violates: the chance of „Odskocz” written by hand into its description; a description of the dried berry saying that it is made of three berries or how much satiety it gives; a description of the furnace saying how many minutes it burns
```

### D-1263

```
  - complies: „Odskocz” at the top of a program carrying „tura zwierzęcia” and the strike under it „Twoja tura”
  - violates: a second list of rules for the defence; a rule with „Odskocz” captioned „Twoja tura”
```

### D-290

```
  - complies: the cells in two columns in the computer layout and in one at a page area 360 px wide
  - violates: two columns of cells at a page area 360 px wide; „Wytrzymałość” standing in Inne
```

### D-309

```
  - complies: in the minutes of an attack „Odskocz” under „Zdrowie poniżej 50 pkt” winning while the
    mage has 40 health, its row on `rule-winning` beside the row of the rule of the character's turn; the combat rule inside a function marked as winning
  - violates: the signs of an attack counted at the mage's full health; the row of the combat rule
    the turn would choose on `rule-running` or on `highlight`; the rules of a function left with their signs of the minute before the attack
```

### D-327

```
  - complies: „● czeka” in `accent` and „✓ rozwiązana” in `positive` beside the name of the map on the picture; „lis” in `danger` in „Co tu jest” of Las — głębiej, which has no section „Odbiera”; „nie odnawia się” and „gasi: Rzucanie czaru Płomyk” in `warning`; at a page area 360 px wide „Cel”, „Teren”, „Co tu jest” and the card „Wyślij na wyprawę” one under the other
  - violates: „czeka” in `positive` or in `discovery`; a cap or a line „gasi:” drawn in `text`; „Odbiera” standing empty on a map with no cap and no suppressed skill; „Teren” and „Co tu jest” side by side at a page area 360 px wide
```

### D-328

```
  - complies: after the page of Las — głębiej shows the fox to a player who has not met it, the
    program editor offering no condition about the fox
  - violates: the page handing the program editor, by a way other than the Understanding, an
    action or a condition the player has not discovered
```

### D-1264

```
  - complies: a fight with the wolf showing a craftsman's stamina after health and under the body row the health and the stamina of the wolf, the bar of 30 full at 30
  - violates: the cell of stamina left in the body row after the fight; a bar of stamina for the fox; the bars showing the end of the fight before the scene does
```

### D-830

```
  - complies: the turns asked anew of the simulation after a load and kept by the scene in the page alone; a long fight at 1× giving each turn 1 second while the clock of the header goes slower
  - violates: the turns written into the save so that the scene can show them; a turn made shorter because the fight has many
```

### D-831

```
  - complies: a turn that opens on the pose of the announced leap while the character stands ready
  - violates: a round that opens on a blow with no announcement shown; the announcement gone after the character's turn
```

### D-1021

```
  - complies: the breastplate lowering the counterattack of the bear and wearing by it
  - violates: a counterattack that takes its whole damage through a shield
```

### D-791

```
  - complies: a „płomyk” that waited through a leap the character dodged lowering the next blow that hits; „Iskra” with „Podsycenie” adding a turn to a burning that a weapon set
  - violates: a power spent on a blow the wolf dodged; a weakening of „płomyk” gone with a blow that missed, or carried into the next encounter
```
