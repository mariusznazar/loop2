# Foundation report, stage 1

Commit: `879dc4d192508e73d2a814c2f34ebbb4ea3dd22f` on `task/skutki-w-walce-i-czary-fundament` (base `dba8ff75`), one file, `foundations/decisions.md`. Not pushed. No question for the human.

Foundation check (`--skip-test-citations`): 4 errors, all of the same cause and all the slices' work, see "Tests to follow".

## Entries

### Foundation entries, row 1 — D-580 „How do the offensive spells of the mage differ?” (new, section "Combat")

- Mark: `the cycle's`. The binding sentence, *Scope*, *Based on*, *Origin*, *Rationale* and *Rejected* are the projected entry's, unchanged. *Relations* (`derives from D-140`) and *Verification* stood as `TODO` in the projected entry; the pair of examples in *Verification* is the writer's, hence the mark.
- EN: The mage's offensive spells differ by the effects they leave for a number of combat turns, not by damage alone, and any combat action may use such an effect.
- PL: Czary ofensywne maga różnią się skutkami zostawianymi na liczbę tur walki, nie samymi obrażeniami, a taki skutek może nieść każda czynność walki.
- Pair, word for word:
  - complies: a new offensive spell of the mage whose row of the data gives an effect over the creature's turns and the number of those turns; an effect over turns given in the data to a combat action that is no spell, and run by the same mechanism
  - violates: a new offensive spell of the mage that differs from „Iskra” in its damage and its price alone; the number of turns of an effect written in the engine; an effect over turns that the engine gives to the spells alone

### Foundation entries, row 2 — D-140 (new paragraph)

- Mark: `row 1` of *Settlements to record*. 287 binding words. *Rejected* gains the ways of Q1 (1.1 b, 1.1 c, 1.2 b, 1.2 c). The pair below is kept until tests of this change hold the sentences.
- EN: Effects over turns sit on the creature and count its turns; burning hurts before each of them, lost ones included, slowing takes every odd one, and a turn taken by stunning and slowing is lost once.
- PL: Skutki siedzą na stworzeniu i liczą jego tury; podpalenie rani przed każdą z nich, także straconą, spowolnienie zabiera co nieparzystą, a tura zabrana przez ogłuszenie i spowolnienie przepada raz.
- Added to the entry's existing pair, word for word:
  - complies: a burning creature that loses health at the start of a turn a stunning takes from it; a creature under a slowing of four turns losing the first and the third of them and acting in the second and the fourth; a stunning and a slowing that fall on one turn losing that turn alone, the slowing then acting on the next as on its second
  - violates: a burning that takes health after the creature's action, or that waits out a turn the creature loses; a slowing that keeps a turn a stunning takes for a later turn; an effect still on the creature in the next encounter

### Foundation entries, row 3 — D-144 (changed sentence, *Verification*, *Rejected*)

- Mark: `row 10`. The reason at „Ucisk” from the backpack in *Rejected* is rewritten as *To do* point 8 gives it. *Rejected* gains Q11 b. 587 binding words.
- EN: A reduction of the next blow that is weaker than the waiting one changes nothing.
- PL: Osłabienie następnego ciosu słabsze od czekającego nic nie zmienia.
- Added to the existing pair (kept until a test holds it), word for word:
  - complies: a kick with „Podcięcie” after a dodge, while the creature loses its turns, leaving the dodge's reduction waiting with its practice
  - violates: a weaker reduction of a strike or a kick taking the place of the waiting one of a dodge, or added to it
- For stage 2 (row 4 of the plan's table): 13 words remain under the limit of 600, so „Żar” and „Szron” need a split (D-582).

### Foundation entries, row 5 — D-147 (two new paragraphs)

- Mark: `row 4` and `row 13`. 430 binding words. *Relations* gains D-140 and D-444. *Rationale* gains the accepted cost of Q14. *Rejected* gains Q7 b and the two ways of Q14. The pair below is kept until tests of this change hold the sentences.
- EN (row 4): The paragraph of a fight writes each turn of a lasting effect and its end.
- PL (row 4): Akapit walki pisze każdą turę skutku i jego koniec.
- EN (row 13): A blow of „Uderz” names its weapon in the instrumental.
- PL (row 13): Cios „Uderz” nazywa broń w narzędniku.
- Added to the existing pair, word for word:
  - complies: a burning that beats the bear reading „Niedźwiedź płonie: niedźwiedź 0/70” and then „Niedźwiedź pokonany.”, with no „Niedźwiedź gaśnie”; a turn that a stunning and a slowing take reading „Niedźwiedź zbiera się z ziemi” with no sentence of the frost; a blow with a spear reading „Mag uderza włócznią: wilk 18/24” and a kick „Mag kopie: wilk 21/24”
  - violates: a turn of burning left out of the paragraph; „Niedźwiedź gaśnie” standing after the mage's next action; a blow with a spear reading „Mag uderza: wilk 18/24”

### Foundation entries, row 6 — D-440 (*Rationale* alone)

- Mark: `the cycle's`. The clause with the „Parowanie”/„Podcięcie” example is removed whole; no other true example was established, so the sentence before it went with it.
- EN: A judging's explanation no longer claims that a bought reduction can replace a stronger waiting one.
- PL: Uzasadnienie oceny nie mówi już, że kupione osłabienie może zastąpić silniejsze czekające.

### Foundation entries, row 7 — D-444 (*Rationale* alone)

- Mark: `the cycle's`.
- EN: The instrumental of an item's name now serves the sentence of the fight that names the weapon.
- PL: Narzędnik nazwy przedmiotu służy teraz zdaniu walki, które nazywa broń.

## Tests to follow (slices' work)

`tests/sim/weakening.test.mjs`, lines 112, 167, 182, 201: quotations of the changed D-144 sentence „The encounter holds one pending reduction, …”. The file's header (line 4) and the names of the tests at lines 111 and 166 ("replaces the dodge's reduction") state the old rule.

No check reports the tests that assert „Mag uderza: wilk …” (task, *To do* point 5); they stop holding the wording D-147 now gives.

## Places outside my file that still state what was altered

- `src/browser/sim/combat.ts`, comment at line 179 (`weakenedAfter`): the waiting reduction is always replaced.
- `src/browser/sim/data/items.ts:39` and `src/browser/sim/data/resources.ts:11`: "The instrumental of the name; no sentence writes it yet."
- `tests/sim/weakening.test.mjs`, as above.
- D-580 *Rationale*, approved text kept unchanged: "of today's combat actions only „Zawierucha” leaves an effect over the creature's next turns" stops being true once „Żar” and „Szron” stand. For the human at the merge, or for the return step.

## Unread material

- The decisions element's `examples.md` and the entries it names.
- The part map, the invariants and the glossary were not read whole; no decision index was generated. Entries were located by text search and the ones changed (D-140, D-144, D-147, D-440, D-444), D-146 and the glossary entry "combat turn" were read.
- `plan.md` beyond *Foundation entries*.

## Searches not found or unclear

- The search of the foundation was by terms (the changed decisions' numbers, „Zawierucha”, the instrumental, the pending reduction, effects), not a reading of every entry; it showed no other entry stating what was altered.
- Glossary "combat turn" ends a turn early "when either side dies or the character flees by „Podmuch” before the other side's response"; a creature that dies of burning before acting is read as covered, and the entry is unchanged.

## Working copies

`.runs/foundation/` in `.runs/worktrees/skutki-w-walce-i-czary-fundament` (edit script, counting script, check output, diff): removed. The side worktree itself stays for the orchestrator.
