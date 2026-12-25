PASS

# Review of the revised spec: Ubrania na postaci

Compared: `spec.md` with `spec-reviewed.md`, against `spec-findings.md` with the orchestrator's answer on finding 1.

## Earlier findings

1. **Clothes in a fight: resolved.** Decision 5a makes the dress follow the turn shown, as the orchestrator answered. It names where the gear of each turn comes from, when it changes within a step, and what happens at a passed-over turn, a change of the program, a change of the pace, reduced motion, a load and the outcome. Checked against the code:
   - `encounterTurns` (`src/browser/sim/run-readouts.ts`) passes the game's own minutes and reads the result, so gear told beside that result can come from the same resolving, as the spec asks.
   - Clothing does not wear in the minutes of an encounter (D-481), so the first turn does begin with the run's gear, and no break in those minutes makes the turns count as changed.
   - Nothing enters the result, the turn's record, the events or the state, so the saved game and D-481 stand.
   - `blowEnds` and `broken` in `src/browser/view/scene-fight-frame.ts` already give the moment a broken weapon leaves the hand, which the shield takes over.
   - `sameTurnLook` compares whole looks, so gear put into the looks takes part in the comparison (D-831).
2. **The grey of the dead character: resolved.** Decision 5 names both changes of the stage, and point 10 of decision 10 tests the grey in the cards themselves.
3. **D-446 and D-322: resolved.** Both are among the changed decisions, each with its meaning, and the tests that change with them are named.

## What the revision broke besides

Nothing found.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-481, D-141 and D-532, without their rationale and rejected ways and with the end of a long list cut; named by the revision as kept.
- Product code: parts of `src/browser/sim/run-readouts.ts`, `src/browser/sim/run.ts` and `src/browser/view/scene-fight-frame.ts`; to check decision 5a.
- The names of the test files of the stage in `tests/view/`; to see whether point 10 has a place to stand.

## Working copies

None was made.

**Unread material:** none of this dispatch. `guidelines/styleguide-browser-view.md` stays read in part, as `spec-review.md` says; its sections on the screens were not compared with the revision either.

**Searches not found or unclear:** none.
