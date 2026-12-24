PASS 9166155848c7bc087091a8bee4749a9f9cf211b9

Review of the fix `fb37e297..91661558`, bounded by `reports/review-whole-findings.md`. No new Critical or Important finding. The file held Minor findings alone, so what remains of them blocks nothing.

## Findings of the fix

Critical: none. Important: none.

### Minor

1. **Two fields of the creature's drawing that nothing in the game reads.** `SceneCreature.run` and `.death` in `src/browser/view/scene-fight.ts`; the fixer names them too. With the old departures gone, only tests in `tests/view/scene-picture.test.mjs` read them. This is the rest of finding 2.
2. **The face test names the beard for the craftsman only.** `FACE` in `tests/view/fight-movements.test.mjs` has the greys of the craftsman's beard and says so, not the dark colours of the mage's beard. A thing over the mage's beard alone would pass. The rest of finding 9.

## The findings of the findings file

| No. | State | Evidence |
| --- | --- | --- |
| 1. Fox's muzzle between the herb's places | remains, kept | Not changed; left for the human. Name it in the request. |
| 2. Dead code of the old fight | fixed | `git grep` finds no `creatureDown`, `creatureOut`, `turnsShown` or `turnsTold`; `turns` is required in `advanceMemory`, and the test of the wolf that ran off to the right edge is gone. The rest is new Minor 1. |
| 3. Comments that say the old thing | fixed | Both comments read in the diff. |
| 4. Torn doc comment | fixed | It stands over `createStageCamera` again. |
| 5. `notYet` in no entry | fixed | D-830 has the paragraph, `derives from D-386` and a `tests:` clause; the test has its `decision:` line. The paragraph is the cycle's, so the request has to quote it. |
| 6. The wolf's loss of balance | fixed | Its own row: the reared pose for one beat and off the ground, the chin-down pose for two. It still lasts 400 ms, and the still image is now the chin-down one. |
| 7. Drawing faults | fixed | Compared enlarged with the old sheets. Only bear frame 5 (7 px) and fox frames 0, 1 and 6 (19, 19 and 18 px) changed. The slit is filled and the thigh meets the leg. |
| 7, fox frame 9 | contested, withdrawn | The frame is one connected drawing and at 6x its hind legs join the body. |
| 8. Spear and club | fixed | The spear's head has a point and shoulders. In every image of the strike neither thing reaches lower than row 60 of rows 0 to 63, on either figure, and the hand is on the shaft. |
| 9. Test of the free face | fixed | Skins, eyes and the craftsman's beard count now. The rest is new Minor 2. |
| 10. Length of „Załóż” | contested, withdrawn | `tests/view/doing-movements.test.mjs:101-109` holds it: at most 1000 ms, and it does not repeat. My finding was wrong. |
| 11. A sign before its spell lands | remains, kept | For the human's eye, as the finding said. |
| 12. Run-in from the left edge | remains, kept | Nothing to change in the code; name it in the request as the cycle's own. |
| 13. Flashes forgotten when a map run starts | fixed for the map run | `restartedMemory` keeps the plan. With that taken out of the built file, the new test "a flash shown shortly before a map run started counts in the limit of its first fight" fails, and with it back all 16 pass. The other half, a scene left and entered again, starts from an empty memory if its readings are made anew; I did not follow that path, and it stays practically unreachable. |

## Declined to judge

- Findings 1, 11 and 12: matters of taste or of the task's words, for the human.

## Checks

| Command | Exit |
| --- | --- |
| `npm run typecheck` | 0 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` over the scene, fight, drawings, creature-movements, held-things, action-coverage, doing-movements, icons and run-screen tests of `tests/view/`, and `tests/sim/encounter-turns.test.mjs` | 0 (935 pass, 0 fail) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 errors, 0 warnings) |

Not run: the full gate (`npm test` with no file), which the dispatch leaves to CI; the game in a browser, since the drawings were compared from the sheets and the figures composed from the built code; Stryker, since the fix changes only data in `src/browser/sim`.

Over 15 minutes: none.

## Reaches beyond the dispatch

None.

## Working copies

Made and removed: `.runs/review-whole/` (old sheets, probes, outputs). `dist/` was built anew at the head; one built file in it was changed for the check of finding 13 and put back. The tree is clean.

## Unread material

None: the text of the diff was read whole, and the three changed sheets were compared pixel by pixel.

## Searches not found or unclear

None.
