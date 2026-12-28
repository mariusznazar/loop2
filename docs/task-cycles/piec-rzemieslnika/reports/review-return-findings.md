# Blocking findings of the review of the return step (the reviewer's words, from reports/review-return-report.md; its two blocking ones first, then its Minor ones, which need no fix)

## Findings

### Critical

None.

### Important (blocking, within the task)

1. **D-994: the lighting and the feeding of a campfire on the tile of a furnace are held by no test and named nowhere as unchecked (WAY-419).**
   - Place: `foundations/decisions.md`, D-994, *Verification*; `tests/sim/furnace-fire.test.mjs:230`.
   - The sentence is "A campfire can be made, lit and fed on the tile of a furnace." At ff063972 *Verification* said that no test checks any part of the decision. The step narrowed it to three parts (no iron, the descriptions, the numbers in the data), so the entry now claims this sentence is held. The report's *Parts and their checks* gives `furnace-fire.test.mjs:230` for the whole sentence (s8), but that test asks only for the refusal of `craftCampfire`. It never lights or feeds a campfire there.
   - Evidence: in a scratch copy of the build I made `actionRefusal` refuse `lightCampfire`, `flintCampfire` and `feedCampfire` on the furnace's tile. A probe confirmed the break: light and feed gave `null` before it and the made-up refusal after it. The 50 test files of the furnace, the campfire, the flint, the sword and the enchanting passed 785 of 785 both without the break and with it.
   - Why it matters: the task asks for it ("Na kafelku pieca można też postawić ognisko i oba grzeją razem"), and an agent reading the entry will take it as guarded.
   - Way out: extend the test at line 229 to light and feed the campfire there, or name the two parts as unchecked with a pair of examples.

2. **Two comments of the change say the opposite of D-998 about „Rozdmuchaj — piec” and „Przekuj” (WAY-420, WAY-263).**
   - Place: `tests/sim/data.test.mjs:843-844` and `tests/sim/data.test.mjs:2561-2562`.
   - Both say that the two actions "carry the event of the first lighting" / "carry this event while no skill opens them". The skill exists since 3cdfad09. The same test (from line 842) expects `revealedBy: { kind: "treeDiscovered", skill: "furnaceWork" }` for both, the row at 2560 lists `feedFurnace` alone, and D-998 says they come with the tree in the first game minute on the map.
   - The comments came with this change (58b6e0fd) and went stale within it. The first stands directly under a line `decision: D-998`. The return step has to correct a comment that states as holding today what the change altered; its report says comments were searched and does not name these.
   - Why it matters: the change's files restate the entry differently, at the place an agent opens to learn what holds D-998.

### Minor

3. `tests/sim/furnace-walk.test.mjs:1-2`: "No map of the game holds a furnace yet, so each case composes its own." Zbocze — stary piec holds one. Same cause as finding 2; it contradicts no entry's rule, so Minor.
4. `tests/sim/enchanting.test.mjs:262`: the test name says "the four marked weapons … and nothing else"; the sword is a fifth marked weapon and the test does not try it. Linked to it: the step removed from D-996 the example of a mage striking with a sword it enchanted. No test enchants a sword; a build in which `actionRefusal` refuses the sword to every enchanting also passed 785 of 785. The data mark `enchantable: true` is pinned at `tests/sim/sword.test.mjs:79`, and D-792 gives the targets by that mark, so I do not call the part unheld. Adding the sword to the targets of this test, with a line for D-996, settles both.
5. D-376, *Verification*: says no test checks "the range, the step and the first number of „Czas palenia pieca”", and the pair has "taking 121 minutes". `tests/sim/data.test.mjs:920` pins `min: 0, max: 120, step: 1, defaultValue: 20` but has no line `decision:`. By the template the part reads as unchecked until the line is added, so the entry is allowed; adding the line D-376 would let the part and its example go. The matching clause of D-994, "takes the numbers of „Czas palenia ogniska” (D-376)", is outside the quotation at `furnace-conditions.test.mjs:40` and D-994 does not name it; the same line settles it.
6. D-774, *Verification*: the pair is for the place of the multiplier alone, but still has the violating example "„Rzuć” refused to a sword in the main hand", which `tests/sim/sword.test.mjs:107` holds. A departure of form with no misleading effect.

