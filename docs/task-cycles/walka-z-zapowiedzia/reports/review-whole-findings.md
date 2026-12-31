# Findings to fix (from the review of the whole change)

## Important

**I1. The mage's explanation of „Energia natury” says something the new fight makes false.** Slice: 42, commit `1f6e6db33` (it rewrote this very `case` and left the sentence; the rule that makes it false came with slice 36).

- Place: `src/browser/view/body-row.ts:532`; pinned by `tests/view/body-row-explanation.test.mjs:105` (`ENERGY_EXPLANATION`).
- The text: „Czary kosztują energię natury; pusta energia nie odbiera zdrowia, zamyka tylko czary.”
- Reasoning: after this change a mage pays nature energy in a fight for „Uderz” and „Rzuć” (4 each) and for „Odskocz” (5) too; „Kopnij” is free (D-175 as this change rewrote it, D-1260, `src/browser/sim/data/actions.ts:561,578,606`), and a rule of such an action is passed over when the energy does not reach its price (D-177). So "spells cost" is incomplete, and "closes only the spells" is false: an empty pool also closes the strike, the throw and the dodge, and in a fight nothing comes back. The change itself says so elsewhere: `tests/sim/rule-signs.test.mjs` expects the reason „brak energii natury: 4 z 5” on „Odskocz”. D-450 requires this explanation to tell what happens below the value.
- Consequence for the player: a mage who stops striking and dodging opens the one place that explains the value and reads that this cannot be the cause. The craftsman's „Wytrzymałość”, written by the same slice in the same file (`staminaExplanation`), does list the costs.
- Fix wanted: the sentence tells that the strike, the throw and the dodge of a fight cost it too and are passed over without it, that nothing comes back in a fight, with prices read from the data as `staminaExplanation` reads them, and the test follows. A search of `src/` finds the sentence in this one place.

## Minor

In the task:

- **M1.** `src/browser/view/clock.ts`, `passRun` (slice 24, `393b2ab62`): each pass of the loop runs the whole remaining gap and then again only to the next attack, so the work after a long frozen gap grows faster than the gap. Measured with a scratch probe (creature that does no damage, one reading at 16×): 162–388 ms for a gap of 60 s and up to 887 ms for 1800 s, against 15–43 ms on `origin/main`. With the game's unchanged reference programs at most 39 ms, hence Minor.
- **M2.** Code nothing reaches: `src/browser/view/scene-turn-looks.ts:80-82` `power.takesTurn` is never set yet read in `src/browser/view/scene-fight-plan.ts:256,261`; `CREATURE_SIGN_SHIFTS` is `{}` (`src/browser/sim/data/creature-movements.ts:71`), its machinery stands in `src/browser/view/scene-fight-frame.ts:14,101,160-161` and `src/browser/view/scene-fight-shown.ts:144,155`, and `tests/view/creature-movements.test.mjs:247` only asserts that it is empty.
- **M3.** `firstChanged` stands twice, in `src/browser/view/clock.ts` and `src/browser/view/scene-fight-plan.ts:479`; two copies of "the first turn that changed" can drift apart.
- **M4.** Fallbacks for fields the type makes mandatory (`CombatExchange` in `src/browser/sim/types.ts:501`): `exchange.announced ?? null` and `exchange.defends ?? false` in `src/browser/view/scene-turn-looks.ts:230,237`, `strengths === undefined` in `src/browser/view/fight-strength.ts:96`, `typeof exchange.announced === "number"` in `src/browser/view/combat-line.ts:262` (there `!== null` is the meant question). They hide a badly built round instead of failing.
- **M5.** *Verification* lines of D-175, D-1240, D-1242, D-1244, D-1264, D-140, D-141, D-143, D-151, D-309, D-388, D-498, D-582, D-830 and D-833 in `foundations/decisions.md` say no test checks things that tests of this change check. Known, for the return step; plan slice 33 asked to name them.
- **M6.** Wording left in decisions the change touched: D-833's *complies* example with a creature „Kopnij” toppled, though „Kopnij” alone throws nothing over (D-498); a doubled space before `derives` in D-833 and D-144; D-147's rationale „since this game counts no rounds”, though rounds are now the unit.
- **M7.** Comments with old lists or counts: `src/browser/run-screen.css:994` („Four stand in two lines of two”, no strength rows), `src/browser/run-screen.css:26`, `src/browser/styles.css:1676`, `src/browser/fed-row.css:3`, `src/browser/fed-row.tsx:2`, and D-1060. The first, the third and D-1060 are known for the return step.
- **M8.** Test comments that still give „0.01 chance of (the wolf of) Las — głębiej”, now a fox at 0.028: `tests/sim/catch-up.test.mjs:48`, `tests/sim/combat-spells.test.mjs:11`, `tests/sim/dismantle.test.mjs:223`, `tests/sim/flint.test.mjs:272`, `tests/sim/great-renewal.test.mjs:248`, `tests/sim/lantern-fire.test.mjs:178`, `tests/sim/summon.test.mjs:367`.
- **M9.** `src/browser/sim/saved-game.ts`, `agreeEnd` (slice 18): a last round in which the creature acted is not compared with `outcome`, so a crafted document whose end disagrees with that round loads. The numbers stay in range and nothing breaks.
- **M10.** No test for two pieces of data: that `opponentPrepares` suggests combat (`src/browser/sim/data/conditions.ts`, slice 3), and the 0 of `staminaBelow` in `LOWEST_READ` (`src/browser/sim/rule-conditions.ts:58`, slice 37).
- **M11.** No case of `tests/view/fight-effects.test.mjs:258-272` tells the sign of a dodge from that of a counter (slice 41).
- **M12.** `tests/sim/carried-versions.test.mjs:1335-1339` (slice 20) carries a map run in a fight in a shape no old version wrote; slice 20's probe showed the code right on the real shape, the test does not.
- **M13.** `tests/view/icons.test.mjs`: a comment names the task it came from (slice 15), against D-82.
- **M14.** Comment lines far longer than their neighbours: `src/browser/sim/new-condition.ts:38` (145 characters), `src/browser/view/fight-effects.ts:4`; stray blank lines in `tests/sim/saved-game-fixture.mjs` (slice 18).

