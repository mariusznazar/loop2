# Fix of the Minor findings of the review of the whole change

**Status:** done with concerns. Commit `91661558`, not pushed.

The concerns: findings 1, 11 and 12 are left for the human; four picture or movement mends are my own judgement by eye; no walk in the running game (not a fix's step).

## Findings

1. **Fox's muzzle at the mushroom between the two places of the herb: not changed, for the human.** No gap closes it while the character fights where it was caught (D-318), the props stay and D-316 puts the creature on the right wherever its frame fits. A mend means changing the side rule of D-316. For the request: accept it, or change that rule.
2. **Dead code: fixed.** `creatureDown`, `creatureOut`, the parameter `turnsShown`, `SceneMemory.turnsTold` are gone, and `turns` of `advanceMemory` is required. The test of the unreachable fall and run off is replaced by one of the departure effect; the sink test now runs `endedThing`; "with no turns given" is removed; "the fall of a creature" left the reduced-motion list; "ending what runs changes nothing where nothing runs" now ends twice, because a reading with turns always keeps a view, which the first end drops (the product already behaved so).
3. **Old comments: fixed** in `scene-fight.ts` and `tests/view/layout-rules.mjs`.
4. **Torn doc comment: fixed** in `stage-camera.ts`.
5. **`notYet` in no entry: fixed.** D-830 (this task's) got one binding paragraph, `derives from D-386`, and a `tests:` clause; `tests/sim/encounter-turns.test.mjs` carries its `decision:` line. Mark: the cycle's. Added sentence, to quote in the request: "An attack whose end lies farther ahead than a fight lasts, which only a saved game state changed by hand holds (D-386), gets no turns from that function." Meaning in Polish: walka, której koniec leży dalej, niż trwa walka (tylko ręcznie zmieniony zapis), nie dostaje tur.
6. **Wolf's loss of balance: fixed by the data.** The wolf has its own `balanceLost` row: the reared pose (frame 9) for one beat, 2 px off the ground, then the chin-down pose (frame 10) for two. Bear and fox unchanged. Two expected values followed (`scene-fight-frame.test.mjs`, `scene-timeline-fight.test.mjs`: frame 9 to 10 at 150 ms of the step), since the movement changed on purpose. Not looked at in motion.
7. **Pose sheets: fixed for bear frame 5 and fox frames 0, 1, 6.** The slit is filled; a thigh now joins the fox's far hind leg to the belly. **Fox frame 9 not changed:** at 8x and 10x both hind legs look joined to the haunch.
8. **Spear and club: fixed.** The straight spear has a narrow leaf-shaped head; the straight grips of spear and club moved one row down the drawing (y 9 to 10, 6 to 7), so both hang 1 px higher. Looked at on the sheet, not on the mage.
9. **Face test: fixed.** `FACE` adds the eye colour and the craftsman's three beard greys to the two skins; it passes on every fight movement. No separate break was run.
10. **Length of „Załóż”: already held, nothing changed.** `tests/view/doing-movements.test.mjs:101` asserts at most 1000 ms and that „Załóż” does not repeat; a fight plays the same movement (D-720).
11. **Sign before the spell arrives: not changed.** The spec asks for it and D-833 does not forbid it. For the human's eye.
12. **Run-in from the left edge: not changed.** Sound, per the reviewer; name it in the request as the cycle's own.
13. **Flashes after a map run starts: fixed.** `restartedMemory` in `scene-memory.ts` carries the last plan over; new test in `scene-memory-fight.test.mjs`. The "left and entered again" half needed no change by reading the code: `leave` ends what runs through `runsEnded`, which keeps `pastPlan`. Only a new game or a scene error forgets it. No test of the re-entry was run.

## Checks

| Check | Exit |
|---|---|
| `npm run typecheck` | 0 |
| `npm run build` | 0 |
| `heavy.py -- node --test --test-concurrency=2` on `tests/view/{scene-*,creature-movements,held-things,fight-*,doing-movements,gathering-movements,drawings-*,run-screen,icons}.test.mjs`, `tests/sim/encounter-turns.test.mjs`, first run | 1 (5 failures: two the wolf's new frame, one my new test passing a memory as a state, one the view kept in the "nothing runs" test, one the gone fall effect) |
| the same, after those were mended | 0 (938 pass) |
| `npm test -- tests/quality/test_function_and_file_size.py` (queue) | 0 |
| `npm test -- tests/invariants/test_sprite_file_content.py` (queue) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `prettier --check` on edited code (first run 1 on two files, then written) | 0 |
| `eslint` on edited code | 0 |

Full gate not run.

**Own-work check:** the requirement most likely missed was that removing the optional `turns` changes what tests and the scene see; the run of the view tests showed it (the 5 failures above), and passed after.

## Other places that state what changed

Searched with `rg` over tracked files for `turnsShown|turnsTold|creatureDown|creatureOut|runs off to the right|runs in from the right|without turns|no turns given`. The fixture's comment is changed. Left: "from the right edge" in `scene-timeline-effects.test.mjs:320,515` and `scene-timeline-fight.test.mjs:176` (cases where the creature or craftsman stands on the right, so true); `tests/sim/encounters.test.mjs:302` is about the simulation. No repeated code added.

## Defects left uncorrected

- `src/browser/view/scene-fight.ts`, `SceneCreature.run` and `.death`: a search of `src/browser/view` for `creature.run` and `.death` found no reader beside the line that builds them; dead fields, not in the findings.

## Reaches beyond the dispatch

`the-way` record-decision files and the decision template; D-141, D-386, D-830, D-831 (finding 5); `scene-art` SKILL whole; slice 8's review and handoff (findings 8, 10).

## Unread material

- `guidelines/testing.md`: only its opening (the output was cut).
- `guidelines/styleguide-browser-view.md`: only its first 3000 bytes.
- `task.md` and `spec.md`: searched and read in passages, not whole.

## Working copies

`.runs/fix-whole/` in the worktree, removed.

## Searches not found or unclear

none
