# Report — the plan's Foundation entries (make-change)

**Status:** done with concerns

## Files and commits

- foundations/decisions.md, +47 / -19 against 4a8e461b.
- 8c05ae47 docs: :memo: record the decisions of the iron pickaxe, the breastplate and the two new furnace maps
- 8d8aa9fb docs: :memo: keep the pair of examples of the sharpening decision as it was

No product code and no test changed.

## Entries

Each is marked `row <n>`; none is marked `the cycle's`. New number D-1021 is provisional (highest on any local or remote branch seen: D-1001).

| Entry | Plan | Mark | Meaning (English) | Znaczenie (język zadania) |
|---|---|---|---|---|
| D-995, new paragraph; relation `narrows D-562` | Foundation entries, row 1 | row 1 | „Wprawne kucie”, „Hartowanie” and „Przekucie” act on every thing made at the furnace, and no branch of the trees of tools or of clothing acts at the making of one. | „Wprawne kucie”, „Hartowanie” i „Przekucie” działają na każdą rzecz z pieca, a żadna gałąź narzędzi ani ubrań nie działa przy jej robieniu. |
| D-959, new paragraph; relation `derives from D-187` | Foundation entries, row 2 | row 2 | Sharpening pays with the iron pickaxe too, and no map with ore takes an iron pickaxe from the chest. | Ostrzenie opłaca się też z żelaznym kilofem, a na mapy z rudą nie wnosi się go ze skrzynki. |
| D-24, one sentence | Foundation entries, row 3 | row 3 | A map with a furnace may give a distance from it nearer than which no ore lies. | Mapa z piecem może podać odległość od pieca, bliżej której ruda nie leży. |
| D-953, new paragraph | Foundation entries, row 4 | row 4 | The iron pickaxe extracts and is sharpened as the pickaxe, and in that work only withstands more uses. | Żelazny kilof odłupuje i ostrzy się jak zwykły, w tej pracy tylko wytrzymuje więcej użyć. |
| D-481, one paragraph | Foundation entries, row 5 | row 5 | The break of the breastplate gives a simulation event and a chronicle entry, as the break of clothing does. | Pęknięcie napierśnika ma wpis w kronice, jak pęknięcie ubrania. |
| D-1021, new, end of section „Gear of a character” (the request names the section) | Foundation entries, row 6 | row 6 | The breastplate is armour: it protects against every blow together with the shield, never alone to zero, wears by blows and not time, warms weakly, has protection fixed against chance and maker, and is not enchanted. | Napierśnik to zbroja: chroni przed każdym ciosem razem z tarczą, sam nie zbija do zera, zużywa się od ciosów, słabo grzeje, ma stałą ochronę i nie da się go zakląć. |

## Choices made

1. **Row 1, „at the making of one”.** The row says the branches of tool and clothing making act on none of the furnace things. Read literally it would forbid „Naostrz” (branch „Ostrzenie” of the tool tree) on the iron pickaxe, against row 4 and the task's To do 3, which gives the qualification („które zmieniają rzecz przy robieniu”; „Ostrzenie” działa). I wrote the qualified form and kept the mark `row 1`. Rejected: the unqualified sentence. Cost if the mark is judged wrong: the entry goes before the human as `the cycle's`.
2. **Row 1, existing sword sentences of D-995 left as they are.** „as they act on the sword” carries the effects over to the other things. Tests quote those sentences (tests/sim/reforge.test.mjs:88, tests/view/furnace-tree.test.mjs:59), so rewording them would have meant changing tests. Rejected: rewriting them generically with the reforging yields 2 and 3. Cost if wrong: D-995 does not itself say that reforging gives half the ore, or name „+5 uses” for the pickaxe.
3. **`narrows D-562`** in D-995: D-562 gives „Wytrzymałe narzędzia” to „a pickaxe”, which the iron pickaxe is by row 4; the accepted task gives the outcome (To do 3, quoted: „Gałęzie „Wytwarzania narzędzi” i „Wytwarzania ubrań”, które zmieniają rzecz przy robieniu, na nie nie działają”).
4. **Row 6 wording** holds no numbers, slot or repair actions (To do 2, not the row). „as a shield does” and the relations to D-58, D-144, D-481 follow from „jak zbroja” and To do 2.
5. **Pairs of examples** added to D-24, D-953, D-481, D-995 and D-1021 for parts a later slice's test is to hold (skill record-decision, step 3). The return step removes what the tests hold; a pair that stays for a part no test holds would make its entry `the cycle's` under the foundation step, so the return step has to judge that. No pair added to D-959 (its existing pair stays).

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, 0 errors.
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors (run after the first edit and after the last).
- Not run: the full suite (not this agent's).

Own-work check: the requirement most at risk is that no sentence a test quotes changed. The second foundation check run, which compares the lines `decision:` with the entries, showed 0 errors.

Walk: alters no behaviour a user sees; only the decision log changed.

## Other places that state what changed

Searched: the decisions naming shield, furnace, pickaxe, sharpening, „Tułów”, „Przekuj”, whetstone; `decision:` lines of D-995, D-959, D-953, D-481, D-24, D-996; tracked .md files outside the log for pickaxe, kilof, breastplate, napierśnik, „Hartowanie”. Changed only the six rows. Named, not changed (none is a row; all in foundations/decisions.md unless said):

- D-340 (line about 13462): lists the chronicle entry of a broken piece of clothing with its words „{Przedmiot} pękł” and its moment. It does not name the breastplate; D-481 now gives it an entry. A breastplate breaks at a blow in a fight, so its moment and order follow no sentence there.
- D-469: the list of things kept piece by piece and of the sorts of numbers (weapon, clothing, shield, tool) names neither new item.
- D-471: general wording („such as the damage … and the blows”); nothing false, the breastplate's protection is fixed, which D-472 allows.
- D-456: does not name the breastplate at „Tułów”, nor the iron pickaxe in the main hand beside „One pickaxe alone”.
- D-466: the order of the maps names neither new map.
- D-998: the first finished lighting brings „Dołóż do pieca” and „the sword” only; the task brings both new things into the Understanding (To do 10).
- D-540: what the figure wears („a hat, a coat, leggings, a shield, a pack … a weapon”) names no breastplate; „The pickaxe is in that hand” does not name the iron one.
- D-58: „Worn clothing slows the cooling” and its cap speak of clothing alone; D-1021 says the breastplate is no clothing and warms weakly, so whether its insulation falls under the same cap is said only by the reference to D-58. The return step or the slice that writes the data may want one sentence.
- D-561: „targets … the hatchet and the pickaxe”, 20 uses to a pickaxe; D-953 now carries the iron one, the list itself is unchanged.
- D-957: the words of a pickaxe's wear („Kilof — {n}/{limit} użyć”) say nothing of the iron pickaxe. D-340's „Kilof pękł” likewise.
- D-380: names the reforging reasons of „Przekuj — miecz” with „{n} z {m} ciosów” only.
- D-996: the sword's statements stay true; nothing to change.
- .claude/skills/loop2-balance/SKILL.md:268 and its copy under .agents/: describe the reference program of `slopeFurnaceSword`; no statement of a rule changed here.

## Reading beyond the handoff

- decisions index of D-145, D-187, D-340, D-456, D-471, D-472, D-473, D-561, D-562, D-563, D-770, D-773, D-954, D-955, D-991, D-992, D-994, D-996, D-1001; D-466, D-540, D-956, D-957, D-997, D-998, D-1000 — for the search of the foundation and the neighbours the handoff asks to name.
- task.md „Settlements to record” and „Questions to settle” for the *Rejected* lines.

## Working copies

.runs/foundation/ (a decision index and extracts of entries) stood in the worktree and was removed.

**Unread material:** none.

**Searches not found or unclear:** a Grep of plan.md for a heading „Settlements to record” found nothing; the table stands in task.md.
