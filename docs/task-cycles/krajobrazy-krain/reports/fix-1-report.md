# Fix report: krajobrazy-krain, round 1

**Status:** done

## Commits

- `f6bab8b31` test: :white_check_mark: hold the cut effect, a load and the landscape of a land in the tests of a journey
- `db44b8702` docs: :memo: name what nothing checks of D-532 and bring both copies of loop2-play in line

Not pushed.

## Files changed (added, removed)

- `.agents/skills/loop2-play/SKILL.md`: +13 -2
- `.claude/skills/loop2-play/SKILL.md`: +2 -1
- `foundations/decisions.md`: +1 -1
- `src/browser/sim/data/lands.ts`: +4 -1
- `src/browser/view/stage-finish.ts`: +1 -1
- `tests/view/journey-scene-host.test.mjs`: +16 -0
- `tests/view/journey-scene.test.mjs`: +1 -0

## Findings

- **I1: fixed.** The "Pauza" test of `tests/view/journey-scene-host.test.mjs` carries a line `decision: D-532` with the whole second sentence and a new assertion: another scene that reads the same game state shows the new land whole, so the passage midway lives in the scene and not in the state. The `tests:` description of D-532 is gone. I first compared it with the three tests that cite D-532: both parts it named (the mark beside "Program", the switch "Objaśnienia") are checked there. *Verification* now names what nothing checks: that the browser view draws from no memory beside the listed ones, the memories of the page alone, and what the scene keeps besides the passage. Its examples stay.
- **M1: fixed.** The test of `sceneMapOf` in `tests/view/journey-scene.test.mjs` carries a line for the first sentence of D-1490.
- **M2: fixed.** Two cases more: a load of another game through `newGame()` while the scene stands, and one in the middle of a passage.
- **M3: fixed.** The test asserts that the effect plays before "Wznów" and that `momentEnds` is null after it.
- **M4: fixed by the comment alone.** `landOfMap` says that only the tests read it, and why. No code of `lands.ts` changed.
- **M5: measured, no code changed.** See below.
- **CI, `test_both_copies_are_byte_identical`: fixed.** `.agents/skills/loop2-play/SKILL.md` is the same file again. I also broke one overlong line in both.
- **CI, `test_no_file_of_the_part_holds_a_value_in_place_of_a_token`: fixed.** A comment inside the shader held the word "canvas", which is also the name of a CSS colour. It is reworded.

None contested.

## The first picture of a journey (M5)

Measured from the first call to WebGL to the moment the card had finished the picture (forced by reading one pixel), on a paused journey, in one headless Chromium with the settings of the phone layout, NVIDIA RTX 3070 Ti, Direct3D 11. The base commit and the branch ran in turn, twice each, seven loads at full speed and seven with the processor slowed 4×.

| | Base | Branch |
|---|---|---|
| First load of a fresh browser | 326 and 380 ms | 393 and 508 ms |
| Later loads, range | 64 to 88 ms | 106 to 158 ms |
| Processor slowed 4×, range | 310 to 406 ms | 426 to 742 ms |
| Textures made | 22 | 60 |
| Their size, estimated at 4 bytes a pixel | 9 MB | 28 MB |
| Shader programs | 7 | 9 |

So the first picture takes some 30 to 70 ms longer at full speed and typically about 250 ms longer with the slowed processor. It happens once, at the start of a journey or its load, while the still picture stands in the place of the scene. I judged this not plainly large and left the code. If it proves too slow on a real phone, the other lands can be drawn one in each later frame. Limits: the slowing touches the processor and not the graphics card, so a real phone stays unverified; the size leaves out textures made by another call than `texStorage2D`; the two rounds of the branch differ from each other by about 30 ms.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test --test-concurrency=2` on `journey-scene-host`, `journey-scene`, `scene-stage-weather` (tests/view) and `land-bounds` (tests/sim) | 0 | 49 pass |
| `python -B -m pytest -q tests/agent_workflow/test_loop2_play_skill.py tests/invariants/test_browser_view_token_values.py`, through the shared queue | 0 | 12 passed; both tests red in CI are among them |
| `foundation_check.py`, `check_instructions.py`, ESLint on the changed files | 0 | on the committed tree |

Not run: the whole test set and the full gate, by the handoff.

I broke the built code in five places to see the changed tests fail. Four were caught: the effect not cut, a load that forgets nothing, a first landscape that does not stand at once, another map for Las. One was not: `forget()` leaving the old passage in place. It changes nothing a player sees, since a scene without a memory lets the landscape stand at once anyway.

## Other

- **Other places that state what changed:** the second copy of the skill, above. Otherwise `none`.
- **Repeats:** none.
- **Defects left uncorrected:** none met.
- **Reaches beyond the dispatch:** none.
- **Working copies:** `.runs/author/` with a worktree of the base commit in `.runs/author/base`, and `.playwright-cli/`; all removed, the worktree with `git worktree remove --force` and `git worktree prune`. The local starts are stopped.
- **Unread material:** none of this handoff. I read the section "Verification" of the template of a decision, unread in the first round.
- **Searches not found or unclear:** none.
- **Changes in files shared with other sessions:** `src/browser/sim/data/lands.ts`, one comment.
