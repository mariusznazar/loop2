# D-464 after slice 20: a rung carries no figure of an archetype

Status: done. Commit 5266b490, not pushed.

## What changed

- foundations/decisions.md, D-464 (the cycle's): the first binding sentence now reads "... and takes all the rest from that map save the figure of an archetype (D-541), which no rung carries; it changes no creature, whose data stay as they stand." Added: Relations "derives from D-542"; the tests clause "the rungs of Zbocze carrying no figure of an archetype"; one Rationale sentence; in Rejected, what was weighed for this part is unknown (the decisions' template for a sentence the cycle writes on its own).
- foundations/glossary.md, "rung" (the cycle's): "... by its numbers alone, save that it carries no figure of an archetype, and is made ..." - the old definition was false for the rungs of Zbocze.
- .claude and .agents copies of loop2-balance SKILL.md, "Adding a rung of the ladder": the same exception.
- tests/sim/data.test.mjs: the quotation of D-464 takes the new clause. tests/sim/archetype-meeting.test.mjs: the same line "decision: D-464" on the test that holds it.

Meaning (English): a rung takes everything its row does not give from the map that opens it, except the figure of an archetype, which no rung has.
Meaning (Polish): szczebel bierze z mapy, która go otwiera, wszystko, czego nie podaje jego wiersz, poza figurą archetypu - żaden szczebel jej nie ma.

## Choice made without the human

The sentence covers every rung, as composeRung does, not only the rungs of Zbocze (D-542 gives the Zbocze case in its "complies" example).

Left as it is: D-448 ("may differ ... by its numbers alone"), read as saying what a map may bring that its opener lacks; leaving the opener's figure out brings nothing.

## Checks

- foundation_check.py: exit 0, 0 errors.
- npm test -- tests/sim/data.test.mjs: exit 0 (66 pass). npm test -- tests/sim/archetype-meeting.test.mjs: exit 0 (10 pass).
- prettier --check and eslint on both changed .mjs files: exit 0.
- Not run: the full gate and any progression measurement.

## Searches not found or unclear

- Searched D-464 and "all the rest from that map" outside .runs, and the wordings "takes the rest", "everything else", "everything the row does not", "the rest of the map" in .md, .ts and .mjs outside node_modules, .runs and .the-way. The comments in src/browser/sim/data/maps.ts already state the exception (876b71be). The other citations of D-464 quote other sentences or name it only.
