# Findings of the review of the whole change

In the reviewer's words. Review report head: `PASS 7235ea965ba9de749d1612d6f955c4c81f43ece8`. No blocking finding.

## Minor (within the task)

1. **`src/browser/sim/combat.ts:699-701` (`strikes` of `firstDefenceTurn`): no test holds that the creature gets no strike where the character's first turn ends the fight by flight („Podmuch”).** Within the task: To do 3 makes this function the one place that says whether the creature gets to strike. The two tests the task asks for, and the older "no defence wins where…" tests, use only a creature beaten by a blow or by fire. There the second half of the condition (`creatureHealth > 0`) answers alone, so the first half, `outcomeOf(after) === "creatureDeparted"`, can be removed unseen. The player would then see „Odskocz” marked as the winning defence after a „Podmuch” that ended the fight, against D-309 and D-146. The code is right today, and the two lines are unchanged from the base, so this is a gap of coverage and no defect.
   - Evidence: the mutant `true && underEffects(…)` survived StrykerJS. With the same break made by hand in the built `dist/browser/sim/combat.js`, every test file of `tests/sim` and `tests/view` that names `ruleSigns`, `faultInSight` or `nowAndNext` still passed (exit 0).
   - Probe, appended to a copy of `tests/sim/rule-signs.test.mjs`: `winners(ruleSigns(asMage(foxFight([rule(11, ALWAYS, DODGE), rule(12, ALWAYS, act("gust"))]), 100)))`. It gives `[12, null]` on the head and `[12, 11]` with the break. As an assertion of `[12, null]`, that line closes the gap.
