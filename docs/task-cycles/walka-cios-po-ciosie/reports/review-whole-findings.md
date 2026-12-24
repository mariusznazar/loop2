# Minor findings of the review of the whole change (reviewer's words)

Review: reports/review-whole-report.md. It passed with no blocking finding.

## Minor findings

1. **The fox's muzzle still meets the mushroom when an attack catches the character on its way between the two places of the herb.** `src/browser/sim/data/scene.ts` (`SCENE_FIGHT.gap`), `src/browser/view/scene-fight.ts` (`creaturePlace`); slice 16, 94189e40.
   - Task, To do 5: "Pysk lisa nie zachodzi na grzyb, gdy walka zaczyna się przy zbieraniu zioła". I probed it. At both places where the character gathers the herb (187 and 150), no idle, bite, threat or lost-turn image of the fox puts its muzzle on the mushroom. At 150 its body stands over the mushroom, and only thrown-back images (up to 2 px, 38 px in the last image of being blown off) touch it with the front.
   - Between them, at 156 to 181 as executor 16 measured (my probe of the whole figure agrees that it overlaps there), the muzzle meets it. „Obchód” crosses there for 640 ms between repeats; forestRavine, forestRavine2 and forestRavine3 have fox, herb and mushroom.
   - Why Minor: it holds wherever the character stands gathering, and nothing the player needs is hidden. No single gap can close it while the character fights where it was caught (D-318), the props stay, and D-316 puts the creature on the right wherever its frame fits. The spec says nothing of these places, and `tests/view/scene-fight-places.test.mjs` names only the two. Tell the human in the request: accept it, or change the side rule of D-316.
2. **Dead code of the old fight.** `src/browser/view/scene-fight.ts:132-223`; left by slices 25 and 26 (805ae614, 8a8bb3da), named by both executors with no owner.
   - The kinds `creatureDown` and `creatureOut`, and the branch `turnsShown = false`, are drawn by nothing: `scene-timeline.ts` draws `creatureLeaves` alone, and `scene-readings.ts` always brings turns. `turnsTold` and the optional `turns` of `scene-memory.ts` exist for tests only.
   - `tests/view/scene-picture.test.mjs:1821-1856,1921-1922` holds the unreachable behaviour, a wolf that "runs off to the right edge", which D-316 no longer says.
3. **Comments that say the old thing.** `src/browser/view/scene-fight.ts:121-131` (running in from and off to the right edge) and `tests/view/layout-rules.mjs:66` ("A creature runs in from the right edge of the frame"). D-316 now says the edge on the creature's side. Slices 21 and 25.
4. **A doc comment torn from its function.** `src/browser/view/stage-camera.ts:42-52`: `frameCamera` went in between the comment of `createStageCamera` and that function, so the explanation of the upper half of the view stands over the wrong function and `createStageCamera` has none. Rule "Comments" of `guidelines/coding.md`. Slice 18, 544423a5.
5. **The answer `notYet` stands in no foundation entry**, though `tests/sim/encounter-turns.test.mjs:268` expects it (rule "Where the expected value comes from"). It follows from D-386 and D-141, but no entry says it. Slice 2; kept from its review.
6. **The wolf's loss of balance looks in two of its four beats like a bite held off** (`creature-movements.ts`, `balanceLost`, frame 9). The spell's picture and the character's movement still tell them apart. Slice 4; unchanged since its review.
7. **Drawing faults in the pose sheets**: a far hind leg of the fox detached (`fox-poses.png`, frames 0, 1, 6 and 9), and a slit in the reared bear (`bear-poses.png`, frame 5). Neither file changed since slice 5's review.
8. **The spear held straight reads as a dart, and club and spear hang 1 px under the mage's feet** (`held-weapons.png`, `held-things.ts`). Slice 6; unchanged.
9. **The test of the free face counts only pixels of two skin colours** (`tests/view/fight-movements.test.mjs`, `SKIN`), so a thing over the eyes or the beard alone passes. Slice 8.
10. **No test holds the length of „Załóż”** that slice 8's review asked for; a longer movement would shorten its turn unseen. Slice 8.
11. **A sign stands before its spell has reached the creature**: in `merge-3-walk/s1.png` (images 9 and 10) the fire is on the wolf while „Żar” is still being thrown. The spec asks for it and D-833 does not forbid it. Slices 12 and 15. For the human's eye.
12. **The run-in from the left edge departs from the task's words for D-316** ("runs in from the right edge") for a creature on the left. The cycle recorded it with its reason: the creature would run through the character. Sound; name it in the request as the cycle's own.
13. **After a map run starts, flashes of the last fight are not counted** (`scene-memory.ts`, `firstMemory` drops `pastPlan`), nor after the scene was left and entered again. The cooldown before an attack makes a fourth flash within one second practically unreachable. Slice 20.

