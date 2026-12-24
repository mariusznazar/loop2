# Report — foundation entries (rows 1 to 9 and 11 to 30)

**Status:** done with concerns — see *Concerns* below. Row 10 is not written, as the handoff says.

## What changed

Base `6f6a61a55630a9040c569eef856aa2a69e2d89d0`, two commits on `task/zaklinanie`, not pushed:

- `2f55a42f` — `foundations/decisions.md` (+245 −116), `foundations/glossary.md` (+6 −0): rows 1 to 9, 11 to 28.
- `7e6e02e3` — `foundations/environment_facts.md` (+24 −0), `foundations/invariants.md` (+1 −1): rows 29 and 30.

Numbers used: D-790 to D-794. D-795 to D-809 stay free. No entry was split.

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` before the change: exit 0, 0 errors.
- The same command on the last commit: **exit 1, 27 errors**, all of one kind, "the quotation stands in no binding sentence", at the tests listed under *Other places*: 11 of D-495, 13 of D-337, 3 of D-306. They come from the sentences rows 18, 20 and 25 allow to change or move. No other error.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.
- `git diff --cached --check`: clean.
- Not run: any test, typecheck or build, since no code or test changed in this step. `tests/view/icon-credits.test.mjs`, the check of `icon-credits`, was not run either.

## Entries

Marks: `row <n>` is the row of *Settlements to record* in `task.md`; the row of the plan stands last.
Every pair of examples added is kept only until a test of this change holds the sentence.

| Entry | Meaning (English) | Znaczenie (po polsku) | Mark | Plan |
|---|---|---|---|---|
| D-790, new, end of "Character skills and nature energy" | Enchanting is a mage's skill: the mage enchants a piece the craftsman made, and the enchantment stays with that piece. | Zaklinanie to umiejętność maga: mag zaklina egzemplarz, który zrobił rzemieślnik, a to, co daje zaklęcie, zostaje przy tym egzemplarzu. | `projected` | Foundation entries, row 1 |
| D-791, new, end of "Items kept piece by piece" | An enchantment puts a spell's power into a weapon or clothing; it acts by itself in any hands, one power an encounter, and a piece carries one for good, „płomyk” alone giving way. | Zaklęcie wkłada w broń albo ubranie moc czaru, która działa sama w rękach każdej postaci, jedna na walkę; egzemplarz niesie jedno na zawsze, a ustępuje tylko płomyk. | `row 1`, `row 5`, `row 7`, `row 10`, `row 11`, `row 18`, `row 19` | Foundation entries, row 2 |
| D-792, new, same section | The mage enchants on a map run by a program rule, for 1 fang, 40 nature energy and 60 minutes, taken in the last minute, so an interruption costs time alone. | Mag zaklina na wyprawie regułą programu, za 1 kieł, 40 energii natury i 60 minut; kieł i energia schodzą w ostatniej minucie, więc przerwanie kosztuje sam czas. | `row 2`, `row 3`, `row 9` | Foundation entries, row 3 |
| D-793, new, end of "Character skills and nature energy" | What „Mocniejszy płomyk”, „Dłuższe ciepło”, „Żar w broni” and „Szron w broni” give and cost. | Co dają i ile kosztują „Mocniejszy płomyk”, „Dłuższe ciepło”, „Żar w broni” i „Szron w broni”. | `row 13` | Foundation entries, row 4 |
| D-794, new, end of "Balance measurement" | The balance instrument enchants the thing a reference program names as a beginning mage does, and uses up a fang of the stock. | Przyrząd balansu zaklina rzecz, którą nazywa program wzorcowy, jak początkujący mag, i zużywa kieł z zapasu. | `row 8` | Foundation entries, row 5 |
| D-470 | An enchantment's numbers come from the enchanter's branches at that moment, never from chance. | Liczby zaklęcia dają gałęzie maga z chwili zaklinania, nigdy los. | `row 4` | Foundation entries, row 6 |
| D-471 | A piece may carry an enchantment, drawn at no making and no winning. | Egzemplarz może nieść zaklęcie, którego nie losuje się przy wytworzeniu ani zdobyciu. | `the cycle's` | Foundation entries, row 7 |
| D-58 | Worn enchanted clothing warms by 0.1 °C a minute in the first 60 minutes of a map run, 90 with the branch, with no adding up. | Noszone zaklęte ubranie grzeje o 0,1 °C na minutę przez pierwsze 60 minut wyprawy, z gałęzią 90, bez sumowania. | `row 12` | Foundation entries, row 8 |
| D-71 | That warmth acts in the step of the body and not in minutes of combat, which still count. | To ciepło działa w kroku ciała, a w minutach walki nie grzeje, choć one się liczą. | `the cycle's` | Foundation entries, row 9 |
| D-120 | A map that suppresses enchanting silences the powers in things for every character; the enchantment stays. | Mapa, która wygasza zaklinanie, ucisza moc w rzeczach u każdej postaci; zaklęcie zostaje. | `row 6` | Foundation entries, row 11 |
| D-121 | The first enchantable weapon crafted reveals „Zaklnij płomykiem”, the first clothing „Zaklnij ciepłem”; the first of them brings the tree with the other two. | Pierwsza wytworzona broń odkrywa „Zaklnij płomykiem”, pierwsze ubranie „Zaklnij ciepłem”; pierwsze z nich przynosi drzewo z dwiema pozostałymi. | `row 14` | Foundation entries, row 12 |
| D-548 | In a carried game, a held action revealed by crafting one named item proves that crafting. | W przenoszonym zapisie znana czynność, którą odkrywa wytworzenie jednej nazwanej rzeczy, dowodzi tego wytworzenia. | `row 21` | Foundation entries, row 13 |
| D-144 | What an enchanted weapon adds, D-791 gives. | Co dokłada zaklęta broń, mówi D-791. | `row 7` | Foundation entries, row 14 |
| D-582 | An effect a weapon left refuses the spell of the same effect. | Skutek zostawiony przez broń odrzuca czar o tym samym skutku. | `row 11` | Foundation entries, row 15 |
| D-147 | A weapon's power has its own sentence right after its blow; a waiting power has none. | Moc broni ma własne zdanie zaraz po ciosie; o mocy, która czeka, nie ma zdania. | `the cycle's` | Foundation entries, row 16 |
| D-380 | „Zaklnij” names the missing thing first, then the enchantment it carries, then the lack of the fang. | „Zaklnij” podaje najpierw brak rzeczy, potem zaklęcie, które już niesie, potem brak kła. | `the cycle's` | Foundation entries, row 17 |
| D-306 | The four actions „Zaklnij” are among those whose targets take no note. | Cztery „Zaklnij” należą do czynności, których cele nie mają dopisku. | `the cycle's` | Foundation entries, row 18 |
| D-290 | The four actions „Zaklnij” end the group „Czary”. | Cztery „Zaklnij” kończą grupę „Czary”. | `the cycle's` | Foundation entries, row 19 |
| D-495, D-496 | The new tree has thresholds 1, 3, 6, 10, 16, 24 and tiers 1 to 5; there are twenty-one skills. | Nowe drzewo ma progi 1, 3, 6, 10, 16, 24 i rzędy od 1 do 5; umiejętności jest dwadzieścia jeden. | `row 13` | Foundation entries, row 20 |
| D-497 | „Tańsze zaklinanie” lowers each enchanting's energy by 5 a rank, prices 1, 1. | „Tańsze zaklinanie” obniża energię każdego zaklinania o 5 na stopień, ceny 1, 1. | `row 13` | Foundation entries, row 21 |
| D-379 | Its question names D-793 among the decisions that give the other branches. | Jego pytanie wymienia D-793 wśród decyzji o pozostałych gałęziach. | `row 13` | Foundation entries, row 22 |
| D-467 | An enchantment stands after the numbers of a piece; the badge of a map run says „tu nie działa” where silenced. | Zaklęcie stoi po liczbach egzemplarza; plakietka na wyprawie mówi „tu nie działa”, gdzie mapa je wygasza. | `row 15` | Foundation entries, row 23 |
| D-327 | „Odbiera” says that enchanted things act as plain ones on such a map. | „Odbiera” mówi, że zaklęte rzeczy działają tam jak zwykłe. | `row 15` | Foundation entries, row 24 |
| D-337, D-509 | The note „ciepłe ubranie {n} min” in D-337; the sentence of the frame moves to D-509 and gains the clothing. | Dopisek „ciepłe ubranie {n} min” w D-337; zdanie o obwódce przechodzi do D-509 i obejmuje ubranie. | `row 16` | Foundation entries, row 25 |
| D-450 | The explanation of temperature gives the warmth of clothing and its minutes. | Objaśnienie temperatury podaje ciepło ubrania i jego minuty. | `row 16` | Foundation entries, row 26 |
| D-477 | How the instrument enchants a thing, D-794 gives. | Jak przyrząd zaklina rzecz, mówi D-794. | `row 8` | Foundation entries, row 27 |
| glossary `enchantment` | The power put into one piece of an item, „zaklęcie”, as distinct from what a mage casts, „czar”. | Moc włożona w egzemplarz przedmiotu, „zaklęcie”, w odróżnieniu od „czaru”, który mag rzuca. | `row 17` | Foundation entries, row 28 |
| facts `game-icons-candle-flame-title`, `-flaming-arrow-title`, `-ice-spear-title`, `-sun-title` | The pages name the icons "Candle flame icon", "Flaming arrow icon", "Ice spear icon", "Sun icon". | Strony nazywają ikony „Candle flame icon”, „Flaming arrow icon”, „Ice spear icon”, „Sun icon”. | `the cycle's` | Foundation entries, row 29 |
| `icon-credits` | *Rests on* gains the four facts; the sentence is unchanged. | *Rests on* zyskuje cztery fakty; zdanie bez zmian. | `the cycle's` | Foundation entries, row 30 |

Row 29: the live page and the archived copy of each icon were fetched on 2026-12-24, each answered HTTP 200 and its `<h1>` holds the title.

### Added pairs of the entries marked `the cycle's`, word for word

- D-471 — complies: two clubs of the same numbers and wear, one with „szron”, standing as two different pieces. violates: an enchantment drawn as a club is made.
- D-71 — complies: a body in a tunic with „ciepło” cooled by the map and warmed by the tunic before the ending action takes effect. violates: the warmth of enchanted clothing added after the ending action; enchanted clothing warming in the minutes of an encounter.
- D-147 — complies: „Broń podpala niedźwiedzia” right after the blow of the club, and „Niedźwiedź płonie” with its health in the next turn. violates: a sentence of a power that waited; the power told in the sentence of the blow itself.
- D-380 — complies: „Zaklnij płomykiem — Tłuk” with a club that carries „szron” in the hand and no fang in the backpack naming the enchantment it carries. violates: the lack of the fang named before an empty main hand.
- D-306 — complies: „Tłuk” as a target of „Zaklnij płomykiem” with no note under it. violates: „brak w plecaku — reguła poczeka” under a target of „Zaklnij ciepłem”.
- D-290 — complies: „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem” and „Zaklnij ciepłem” ending „Czary” in this order. violates: „Zaklnij żarem” in „Żywność i walka” beside „Żar”.

## Concerns

- **The temporary pairs need removing.** Each new or changed decision, D-379 apart, says "no test holds yet" with a pair, or for D-790 to D-794 a pair alone. The slice whose test holds the sentence has to turn it into the name of the test; a pair left at the end makes its entry `the cycle's`.
- **Little room for task 11.** Words of 600: D-467 598, D-477 597, D-144 594, D-337 591. D-495's first paragraph has 238 of 300 and D-496's first 276. A sentence task 11 adds to D-144 has 6 words of room at the merge.
- **Merge conflicts to expect** in D-58, D-71, D-120, D-121, D-144, D-147, D-290, D-306, D-379, D-380, D-450, D-495 and D-496, mostly in *Verification* and at the end of *Rejected*, which are one line each. If task 11 changes the count of skills, "twenty-one" has to be counted anew in D-495, D-379 and D-479.
- **D-128 is unchanged.** No row names it. It lists its kinds of revealing event as examples ("such as"), so the crafting of any item of a list does not collide with it; yet it names apart the attack of any creature, a like kind. Whether to add such a sentence is for the orchestrator to settle.

## Own-work check

I read the word diff of every changed entry and corrected what I found: D-467 was over the limit, and D-792's rationale had said that a hungry mage ends starving, where the task says that one below 66 satiety ends hungry and loses its streak. Only `foundations/` changed. The change alters no product behaviour, so there is no walk through the product.

**Reaches beyond the dispatch:** the count "twenty" also changed in the *Verification* of D-379 and D-479, and the introduction of the section "Items kept piece by piece" gained "how a piece is enchanted and what that gives", since D-791 and D-792 stand there.

## Choices

- D-790 to D-794 were put by topic: the enchantment of a piece with the pieces, the skill and its branches with the skills. Rejected: all five in one section, which has no topic of its own. Cost if wrong: moving an entry, no number changes.
- The tiers of the new tree stand in a paragraph of their own in D-496. Rejected: adding them to its one paragraph, which would pass 300 words. Cost if wrong: small, wording alone.
- D-380 leaves out the lack of nature energy, whose place D-310 gives. Rejected: repeating it. Cost if wrong: one clause.
- Where the task keeps no way not chosen, *Rejected* says that what was weighed is unknown. Rejected: deriving a way. Cost if wrong: a reader learns less.

**Other places that state what changed:**

- Quotations of D-495 broken now: `tests/sim/data.test.mjs:1757`, `tests/sim/skills.test.mjs:123`, `tests/sim/spells-data.test.mjs:176`, `tests/sim/tending.test.mjs:110` and `:131`, `tests/sim/tiers.test.mjs:182`, `:206` and `:234`, `tests/view/character-skills.test.mjs:27`, `tests/view/spell-trees.test.mjs:34` and `:81`.
- Quotations of D-337 broken now, whose sentence is in D-509: `tests/view/body-row.test.mjs:390`, `:422` and `:437`, `tests/view/body-row-otulina.test.mjs:43`, `:58`, `:73`, `:88`, `:106`, `:120` and `:137`, `tests/view/body-row-motion.test.mjs:260`, `tests/view/body-row-cells.test.mjs:446` and `:570`.
- Quotations of D-306 broken now: `tests/view/rule-pick-view.test.mjs:864`, `tests/view/rule-picks.test.mjs:220` and `:400`.
- Quotations of the list of D-290, which the check accepts but whose tests assert the old list: `tests/sim/data.test.mjs:699` and `:813`, `tests/sim/discovery.test.mjs:1538`.
- Comments that name D-337 for the frame: `src/browser/run-screen.css:994`, `src/browser/view/body-row.ts:115` and `:169`, `src/browser/view/body-row-cells.tsx:148`; `guidelines/styleguide-browser-view.md:611` names D-337 with D-509 for it.
- Lists of the decisions that give prices, without D-793: `AGENTS.md`, `.claude/skills/loop2-balance/SKILL.md:446` and `.agents/skills/loop2-balance/SKILL.md:446`.

**Unread material:** none of what the handoff names; other files of the record directory were not read, as it says. The listing of files outside `foundations/` that name D-337, D-509, D-495, D-496, D-497, D-562, D-477 or D-290 was read in part, filtered to `src/`, `balance/` and `guidelines/` for five of those numbers.

**Searches not found or unclear:** none

**Working copies:** `.runs/foundation-entries/` held the scripts of the edit and the fetched pages of the icons; it was removed before the return.
