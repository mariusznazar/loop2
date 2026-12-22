# Findings of the review of the whole change to fix (range 6dfcbd7e..24240ef2): the 3 blocking first, then the 18 Minor

The probes the findings name lie in `reports/review-whole-probes/` of the record directory.

## Important (blocking)

1. **An action the craftsman does not learn vanishes from its pick, in ordinary play, where it has to stand greyed „robi to mag”.**
   - Contradiction: yes — D-289. Slice 15, commit `3da23dcd`; no slice review covered it.
   - Place: `src/browser/view/rule-picks.ts`, `archetypeCellReason`, line `if (probes.length === 0) return null;`, with the filter of `actionCells`.
   - What is wrong: `actionProbes` gives only the targets the Understanding holds. „Napraw” is known, but nothing repairable is, so there is no probe and no reason. `knownRepertoire` of a craftsman lacks the action, so the filter drops the cell. „Odnów” vanishes in the same way.
   - Why: D-289 and *To do* 3 say that every known action the archetype does not teach stands greyed, before every other reason ("„Napraw” greyed whole"; "violates: the spells of the mage missing from the pick in the map run of a craftsman").
   - Evidence, through the simulation (`review-whole-probes/reach.mjs`; the solved maps are set by hand, the Understanding is earned by playing). A mage gathers fiber on Las, which reveals `repair`, then meets the craftsman on Zbocze. The craftsman's pick is then: explore, wander, walkTo, gather, patrol[GREY gałąź niewykupiona], craft, wrap[GREY robi to mag], sense[GREY robi to mag]. No `repair`, while `repair known: true`. The mage in the same state shows repair[GREY gałąź niewykupiona].
   - `tests/view/archetype-picks.test.mjs` uses the full Understanding only, so it does not see this. Case 7 of the walk (`executor-25-report.md`) saw „Napraw” missing and put it down to "not discovered", unverified; it may be this defect.

2. **„Wytwórz” stands greyed whole „robi to mag” although the craftsman makes things.**
   - Contradiction: yes — D-289. Slice 15, commit `3da23dcd`. Same function as finding 1, opposite failure; one fix can close both.
   - Place: `src/browser/view/rule-picks.ts`, `archetypeCellReason`, and its docstring, which states the rule as the code does ("one of the targets the Understanding holds").
   - What is wrong: the cell is judged by the targets the Understanding holds. D-289: "only where the archetype teaches the action with no target of the game's data; where it teaches the action with any, the cell stays open"; its *violates*: "„Wytwórz” greyed whole though the craftsman makes a torch".
   - Evidence: `review-whole-probes/probe.mjs` case A (known items stick, stone, club) prints `craft:GREY(robi to mag)`. I built this Understanding by hand; I did not find a way to it in ordinary play, where the stick brings a target the craftsman makes. A loaded document can hold it.
   - Way out for 1 and 2: judge the cell by all targets of the data for the action, not by the known ones, and add a test with a partial Understanding for each.

3. **Outside a map run the pick of a game whose Understanding holds the craftsman alone offers the mage's actions.**
   - Contradiction: yes — D-196 (*violates*: "an action offered outside a map run whose character skill no archetype in the Understanding predisposes").
   - Slices 14 and 15, commits `0fedf6af` (the offer) and `3da23dcd` (the pick).
   - Place: `actionCells` in `src/browser/view/rule-picks.ts` filters and greys by `knownRepertoire` (`src/browser/sim/understanding.ts:375`), which outside a map run takes the created archetype, the mage.
   - Why: *To do* 7 says that in a loaded game whose Understanding knows only the craftsman the offer "jest ofertą rzemieślnika". The saved-game code admits such a document on purpose.
   - Evidence: `probe.mjs` case C prints as open: lightCampfire, lightItem, spark, gust, wrap, sense, renew; and gale and repair greyed „wybierzesz w przejściu postaci, która ją kupiła”.
   - `editorRepertoire` itself is right and is all that `tests/sim/archetype-reason.test.mjs` checks; no test reads the pick in this state. Only a loaded document reaches it today. The same code would leave a skill only the craftsman has out of the pick once task 5 adds one.

## Minor

Own:

1. `src/browser/view/item-target-pick.ts:117,131`: the view recognizes the reason by the text prefix „robi to ”, which `src/browser/sim/understanding.ts:519` writes. A change of wording there silently breaks the pick.
2. `src/browser/view/scene-memory.ts:173`, `figureEffectsAfter`: `sceneDrawing(lastState)` is built again at every new state while the scene goes on, only to learn whether the previous state was a meeting. Testing that first avoids it.
3. `prefersReducedMotion` stands twice: `src/browser/view/scene.tsx:649` and `game-view.ts:163`.
4. `tests/view/archetype-picks.test.mjs:104,115`: the comments name "task 5, point 3"; it is point 3 of this task.
5. `src/browser/sim/judging.ts`: no test holds that a judged run gets the archetype's `hasNatureEnergy`. My judging probe gave the same twelve results in all four variants, so it proves nothing either way.

Carried from the slice reviews and still standing at the head:

6. Slice 3: which work frames were chosen has no reason in the foundation (row 9 of *Settlements to record*); D-271 names no frames.
7. Slice 4: `tests/sim/archetypes.test.mjs:9,16`: the decision quotations do not carry the values expected („mag”, „Rzemieślnik”).
8. Slice 4: `src/browser/sim/data/scene.ts`, the comment over `SCENE_MAGES`, speaks of the mage alone (a bend that stands on its first frame, a death of six frames); the craftsman's death has eight.
9. Slice 4: no test holds the frame counts and sizes of the craftsman in `SCENE_MAGES`.
10. Slice 4: the icon check stands twice, in `tests/sim/archetypes.test.mjs` and `tests/view/icons.test.mjs:570`.
11. Slice 10: D-128 and the field `revealedBy` in `src/browser/sim/data/archetypes.ts` can be read against each other.
12. Slice 10: two of its four unprotected behaviours still are. Against `archetype-meeting.test.mjs` alone the mutations "share the caller's figure instead of copying it" (`newMapRun`) and "do not compare the archetype" (`sameRevelation`) survive. The other two are now killed. With two archetypes the second changes nothing a player sees; a third would need it.
13. Slice 11: `tests/sim/previous-programs.test.mjs:398-405`: `knowledgeSeen` has a sixth key, `archetypes`, which the game does not write.
14. Slice 11: `tests/sim/saved-game-archetypes.test.mjs:52,97,112`: D-206 is quoted over cases it does not rule.
15. Slice 11: some cases of that file repeat cases of `saved-game.test.mjs`.
16. Slice 11: `tests/sim/saved-game.test.mjs:2568`: the comment calls 24 the current version (it is 25), and the list ends at 23.
17. Slice 11: `guidelines/coding-saved-game.md:98` is far longer than the lines round it.
18. Slice 3 noted it and declined to judge it: `guidelines/testing.md:416` says the sprite test runs the command and reads its arguments; it also reads the pictures of the repository and compares the joined sheets with the committed ones.

