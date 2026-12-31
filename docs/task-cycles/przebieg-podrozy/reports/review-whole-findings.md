# Findings of the review of the whole change (Minor, within the task)

Review report: reports/review-whole-report.md, range 9f21e54c9..e953709be. No blocking finding.

**M1. The way round the camp is tested in two of its three straight directions.**
Place: `src/browser/sim/journey-paths.ts:35-48` (`campOnEveryWay`), tests in `tests/sim/journey-paths.test.mjs`.
What is wrong: with the third direction (`from.q + from.r === goal.q + goal.r`) replaced by `false`, and with the check that the camp lies between the two tiles replaced by `true`, every selected test stays green. The first break would let a goal straight through the camp win a tie it must lose. The second would make a goal beside the camp lose a tie it must win. The same holds for line 37, a campfire on the camp tile itself in a tie with another one equally near.
Why it matters: D-1166 makes this rule binding, and a later change could break one direction unseen.
Evidence: survivors at `journey-paths.ts:41:5`, `41:25`, `44:5`, `37:7` and `37:35` in `reports/review-mutation.txt`. The code itself is right: `reports/review-probe-ways.mjs` compares it with a brute-force search over 3721 pairs of tiles (156 with every shortest way through the camp) and 31464 ties, with 0 wrong. An assertion on a tie along the third direction, and one on a goal beyond the character on the far side from the camp, would close it.

**M2. Some of what a journey gives back or takes is not held by a test.** The code is right in each case; the tests miss a break of it. All in `src/browser/sim/journey.ts`:
- line 377: on the return to the camp the gear stays with the character (point 5 of the task). With the gear lost instead, all selected tests pass, since the character of the return tests wears nothing. A test covers only the gear at „Zakończ” in the middle.
- line 194: after a death that took the gear, „Zakończ” and „Restart” do not give it back (point 6). No test holds that, only the state right after the settlement.
- lines 213 and 396: „Restart” and the settlement of a death act on the journey's character. Every such test has character 1, so taking the first of the team passes.
- line 105: setting off clears the stop note of an earning loop of that character alone. Clearing everybody's passes.
- line 226: the events `restartJourney` returns are asserted nowhere.
Evidence: survivors at `377:7`, `194:7`, `213:17`, `396:17`, `105:24` and `226:13` in `reports/review-mutation.txt`.

**M3. Two decisions that list the walks do not name „Idź — obóz”.**
Place: `foundations/decisions.md`, D-720 (how the scene shows each walk) and D-443 (which actions keep a kind of their own).
What is wrong: D-720 says how „Idź — piec” and „Idź — wędrowcy” are shown and D-443 says why they keep their own kinds; neither speaks of the walk to the camp. No sentence became false: by D-720 every action outside a fight takes the movement the data name, and it does.
Why it matters: `tests/view/doing-movements.test.mjs` and `tests/view/scene-picture.test.mjs` now expect the ordinary step and the walk to the right edge for the camp walk, with no sentence that asks for it. The author named the D-720 gap (word limit of the entry), but not the D-443 one.

**M4. Form of some changed entries.**
Place: `foundations/decisions.md`. D-1010, D-290 and D-368 gained a sentence, but their *Rejected* neither gives what was weighed for it nor says it is unknown, as they do for every earlier addition. D-1010, D-200, D-389 and D-453 now speak of a journey with no relation to D-1160, while D-71 and D-1166 have one. The content agrees with the code.

