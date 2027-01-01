# Findings of the review of the whole change (range 62b15e56e..9629b24a5), in the reviewer's words

## Important

### I1. D-532: the new part of the binding sentence is neither held by a test of its own nor named as unchecked, and the old `tests:` description stayed

- Place: `foundations/decisions.md`, D-532, second paragraph and *Verification* (commit `013ef7737`).
- What is wrong: the change adds to the binding sentence "from which land of a journey its picture passes and how far that passage has gone". No invariant names it. The only tests with a line `decision: D-532` (`tests/view/descriptions-setting.test.mjs:53`, `tests/view/judging-cache-page.test.mjs:325` and `:353`) quote the first paragraph and check the browser's lasting storage. *Verification* did not change: its general words "the part no test holds" do not name the new part, and its examples list the other memories of the scene one by one (a walk, a missing picture, the turns) without this one.
- The template of a decision at the pinned commit (`.the-way/elements/decisions/template.md`, "Verification") also says that a change touching an entry's binding sentences removes the `tests:` description, after comparing it with the tests. D-532 still opens with `tests:`. The author's report lists that section as unread from its start on.
- Why it matters: a later reader of D-532 cannot tell that nothing checks the rule for the passage, for example that it is never written into the game state or the save. WAY-419 grades this Important, and it is within the task (row 3 of *Settlements to record*).
- Evidence: `grep -rnE "decision: D-532" tests`; `git diff 62b15e56e..9629b24a5 -- foundations/decisions.md`.
- In mitigation: the code keeps the rule (`scene-readings.ts` holds the passage in a local variable), and the host tests of the passage draw it from a state that holds nothing of it. They only carry no line for D-532.
- Ways to close it: a line `decision: D-532 "The scene also draws from …"` at the "Pauza" test of `tests/view/journey-scene-host.test.mjs`, or the part named as unchecked in *Verification*. In both cases the `tests:` description goes, as the template gives.

## Minor

All within the task unless a finding says otherwise.

- **M1. D-1490, first sentence, has no test line.** Place: `foundations/decisions.md`, D-1490; `tests/view/journey-scene.test.mjs:54-64`. The sentence "On a journey the scene shows the landscape of the land the character stands in, each land with one landscape, one time of day and one weather" is not named as unchecked, and no test carries a line for it. The test that holds it exists, but cites D-551 and D-622 alone. By the template a part whose test has no line reads as unchecked. Graded Minor because that test fails when the part breaks: with another map for Las in the built data, 3 tests failed. One more `decision:` line closes it.
- **M2. "After a load" is quoted but not exercised.** Place: `tests/view/journey-scene-host.test.mjs:321`. The test quotes "After a load, after a return to the screen and under reduced motion …". Its cases are reduced motion, a start, a left screen, a hidden tab, a scrolled-out scene and the setting changed midway; none loads another game through `newGame()`. The first reading of each case does resemble a load of the page. The behaviour is right: my probe of `newGame()` followed by a journey in another land, and of `newGame()` in the middle of a passage, passes (`reports/review-whole-probe.mjs.txt`).
- **M3. "„Wznów” … cuts the effect" is quoted but not asserted.** Place: `tests/view/journey-scene-host.test.mjs:306`. The test checks only that the passage runs on. It would pass if the effect of the discovery went on too. An assertion on `bench.last().momentEnds` after „Wznów” would hold the quoted half.
- **M4. `landOfMap` has no user in the product any more.** Place: `src/browser/sim/data/lands.ts:128`, with the comment of `maps` at line 23. Only `tests/sim/land-bounds.test.mjs` calls it. It still has a purpose there: it holds D-1161. The author left it because another session edits the file. It is code without a user after the change, for a later clean-up or a word in the comment that only the tests read it.
- **M5. The cost of the first picture of a journey was not measured.** Place: `src/browser/view/stage.ts`, `draw`, the block under `allDrawn`. The first picture draws all three lands, and a journey then holds three scenes, each with its own textures of the things, shadow map and finish pictures. The author names the cost and did not measure it. The phone case ran in a phone-sized window on a desktop graphics card, so a real phone is unverified. The task asks for fluency while borders are crossed, which was measured, so this is no missed requirement.

## Red check of CI on the branch (run 53117222757, head 9629b24a5), added by the orchestrator

Job "part (4)": FAIL: test_both_copies_are_byte_identical (test_loop2_play_skill.Loop2PlaySkill) — AssertionError on SKILL.md: the change edited `.claude/skills/loop2-play/SKILL.md` and not its other copy.
Job "part (1)": FAIL: test_no_file_of_the_part_holds_a_value_in_place_of_a_token (test_browser_view_token_values, invariant `browser-view-token-values`) — AssertionError: ['src/browser/view/stage-finish.ts: line 87: in a literal: the colour canvas'] != []
