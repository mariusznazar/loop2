PASS f6bab8b31c7965edab3b6756b791606300823e64

Range reviewed: `9629b24a5..f6bab8b31`, the whole fix, as the orchestrator corrected the handoff.

## Findings of the findings file

- **I1: fixed.** The "Pauza" test of `tests/view/journey-scene-host.test.mjs` carries a line `decision: D-532` quoting the sentence with the new part. A new assertion shows that a second scene of the same game state shows the new land whole, so the passage is kept in the scene and not in the state. With the pause broken in the built code the test fails. The `tests:` description of D-532 is gone, both things it described are still checked by the tests that cite D-532, and *Verification* names what nothing checks.
- **M1: fixed.** The test in `tests/view/journey-scene.test.mjs` carries the line for the first sentence of D-1490.
- **M2: fixed.** Two cases load another game through `newGame()`, one of them midway. With a load that forgets nothing, the test fails.
- **M3: fixed.** The test asserts that the effect plays before „Wznów” and that `momentEnds` is null after it. With an effect that goes on, the test fails.
- **M4: fixed.** The comment of `landOfMap` says that only the tests read it, and why. That was one of the two ways the finding gave.
- **M5: fixed, as far as it can be here.** The cost was measured: about 30 to 70 ms more at full speed and typically about 250 ms more with the processor slowed 4×, once at the start of a journey, and about 28 MB of textures in place of 9 MB. I did not repeat the measurement. A real phone stays unverified, and the fix report says so.
- **CI, `test_both_copies_are_byte_identical`: fixed.** The two files are byte-identical, and the test passes.
- **CI, `test_no_file_of_the_part_holds_a_value_in_place_of_a_token`: fixed.** The comment in the shader no longer holds the word that is also a colour name. The test passes.

No finding was contested.

## New in the fix diff

Critical: none. Important: none.

Minor:

- **N1. D-532 *Verification* does not say that the number of a creature's record has no test under this entry.** Place: `foundations/decisions.md`, D-532. The first paragraph names that number among the memories in the lasting storage. The three tests that cite D-532 check the mark beside „Program” and the switch „Objaśnienia”. The record itself is tested in `tests/view/judging-cache-record.test.mjs`, under D-440 and D-441. The fix replaced the general words "the part no test holds" with a list, and the list leaves this part out. The change did not alter that sentence, so WAY-419 does not reach it. A line `decision: D-532` at a test of the record would close it.

No code made to pass a test was found. The only product code touched is two comments, one of them inside the text of a shader.

## Declined to judge

None.

## Checks run

In a worktree of `f6bab8b31`, after `npm ci` through `heavy.py` (exit 0) and `npm run build` (exit 0):

- `node --test --test-concurrency=2` on `journey-scene-host`, `journey-scene`, `scene-stage-weather`, `scene-passage` (`tests/view/`) and `tests/sim/land-bounds`: exit 0, 53 pass.
- `python -B -m pytest -q tests/agent_workflow/test_loop2_play_skill.py tests/invariants/test_browser_view_token_values.py`, through `heavy.py`: exit 0, 12 passed.
- The built code broken in 3 places, one at a time: all 3 caught, as named above.
- `npx eslint` and `npx prettier --check` on the four changed code and test files: exit 0 each.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn.
- `cmp` of the two copies of the skill `loop2-play`: exit 0.

Not run: the whole test set and the full gate, held back by the handoff (CI on the request runs them); the game in a browser, since the fix changes no behaviour.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/view/judging-cache-page.test.mjs` and `tests/view/judging-cache-record.test.mjs`, to see what the tests that cite D-532 hold.

## Working copies

- `.runs/review-whole/head`, a worktree of `f6bab8b31`: removed with `git worktree remove --force` and `git worktree prune`. `.runs/review-whole/` was removed too.

## Unread material

none

## Searches not found or unclear

- The head in the handoff of the fix review was the first of the two commits of the fix; the orchestrator corrected it on question.
