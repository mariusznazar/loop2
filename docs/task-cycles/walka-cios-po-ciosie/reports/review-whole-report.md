PASS fb37e297dd878ba9ceaea3e8a54a7585d4ce01fd

Review of the whole change, range `7f8cd661..fb37e297`, 88 files. Blocking 0, Minor 13, out of scope 2.

The change meets the task's To do 1 to 11 as far as code, tests, foundation and the walk evidence show it. Slices 1, 3, 7 and 11 to 29 had no review of their own; I read their product code whole and most of their tests.

## Blocking findings

None.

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

## Findings out of scope

1. `stryker.config.json`: the initial run with all listed files passes Stryker's default limit of 5 minutes on this computer at 2 processes, so the command `guidelines/testing.md` gives fails here.
2. „Załóż” with one belt whatever is put on (D-720) is the answer of task 8, already on `main`; the human has not confirmed that meaning.

## The choices of the cycle

I judged those the handoff lists and block on none. The left run-in, the gap of 14 px, 160 ms as the shortest turn shown, `notYet` and the reworded D-640 and D-711 fit their sources. The request still has to show the new movements in motion and the numbers of the effects' colours (D-415), and to name findings 1, 11 and 12.

## Declined to judge

- Whether the drawings are pretty, and whether a person tells every action apart at 1×: the human's; I looked only at the walks' pictures.
- The movement and pictures of „Załóż”, „Opatrz” and gathering that came from `main`: other tasks.

## Checks

Run in the reviewed worktree, which stands at the head; only ignored files were written.

| Check | Exit |
|---|---|
| `git rev-parse HEAD`, `git status --short`, `.the-way` against its gitlink | head as given, clean, equal |
| `npm run typecheck`, `npm run build` | 0, 0 |
| `node --test --test-concurrency=2` on `tests/view/` `*fight*`, `scene-*`, `drawings-*`, `creature-movements`, `held-things`, `action-coverage`, `doing-movements`, `icons`, and `tests/sim/encounter-turns`: 908 pass, 0 fail | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py`: 0 errors | 0 |
| `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings | 0 |
| `python -B .the-way/task-cycle/change_file_sizes.py 7f8cd661 fb37e297` | 0 |
| Stryker, `--concurrency 2 --mutate "src/browser/sim/run-readouts.ts:140-170"`, the repository's configuration: the initial run timed out after 5 minutes | 1 |
| Stryker again, lines 140-165, a scratch configuration with only the 12 test files that name `run-readouts`: 25 mutants, 23 killed, 2 timed out, 0 survived | 0 |
| Two scratch probes of the fox against the mushroom (finding 1). The second stopped with exit 1 only on its last command, a listing of a file not yet there | printed whole |
| Both copies of the skill `loop2-scene-art` compared | equal |
| PNG files added: six, all sprites; no screenshot among the commits | — |

Changed invariant: `scene-picture-coverage`, now also held by `tests/view/fight-coverage.test.mjs` and `tests/view/action-coverage.test.mjs`; both pass and name no action of the game.

Not run:
- the full `npm test`: forbidden by the handoff, CI is the gate;
- a browser of my own: I looked instead at `merge-3-walk/s1.png`, `executor-28-walk/places.png` and `executor-28-walk/strips1.png`, so what a player sees rests on the executors' walks;
- mutations of the view code: Stryker covers `simulation` alone (D-94);
- a size run of the base to compare: the size test passes at the head.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/product-guidelines/reading.md` and `.the-way/elements/common/way_of_working.md` (part): the method asks for the selection.
- Three pictures of the walk directories under `reports/`: evidence for the walks.

## Working copies

`.runs/review-whole/` (index, probes, logs) and `.stryker-tmp/` in the reviewed worktree: both removed. `dist/` was rebuilt from the head.

## Unread material

Decisions of the index read whole: 21 (D-140, D-141, D-315, D-316, D-317, D-318, D-320, D-322, D-349, D-415, D-532, D-600, D-710, D-711, D-720, D-830 to D-835). The other 35 listed in full I read by their binding sentences; the 427 outside the chosen sections by heading, D-349 and D-600 of them whole.

- Bearing on the change and not read whole: D-271, D-147 and D-640 (their changed lines and binding sentences read), D-386, D-554, D-622, D-425.
- `guidelines/testing.md`: read "Choosing the level" to "Behaviour, not implementation" and "AI in tests" to a part of "Test files in the gate"; the rest, "Trust boundaries" among it, not read.
- `guidelines/styleguide-browser-view.md`: read "The drawings page", "The style of the mage and of the wolf" and "The screen of a map run", and the lines the change touches; the rest not read.
- `guidelines/coding-browser-module.md`: the table of files and the changed lines read; the rules after "TypeScript i DOM" not read.
- `foundations/invariants.md`: read `scene-picture-coverage` and the changed lines, not the other 82 entries whose *Part* names `browser-view` or `simulation`.
- `foundations/glossary.md`: not read.
- `plan.md`: read the entries, slices 1 to 7, the coverage and the start of the choices; the sections of slices 8 to 28 not read whole.
- Tests: the diffs of `creature-movements`, `drawings-list`, `drawings-motion` and `scene-movement` not read, only run.

## Searches not found or unclear

- The task does not say whether "przy zbieraniu zioła" covers the walk between the two places of „Obchód” (finding 1).
- No decision gives a place for signs before their spell lands (finding 11).
