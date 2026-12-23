# Return step — Scena na three.js

**Status:** done

**Commit:** a6b2c9eb631d1d78a1e94cfcb03d8fc7ee327c0d on `task/scena-na-three-js`, not pushed.

## Files (added, removed)

- 7	7	.agents/skills/loop2-scene-art/SKILL.md
- 7	7	.claude/skills/loop2-scene-art/SKILL.md
- 138	157	foundations/decisions.md
- 2	2	src/browser/headquarters.css
- 1	1	src/browser/run-screen.css
- 2	2	src/browser/view/world-area.tsx
- 2	0	tests/forest-scene.test.mjs
- 1	0	tests/view/scene-frost-contrast.test.mjs
- 1	0	tests/view/scene-host-failures.test.mjs
- 2	0	tests/view/scene-host.test.mjs
- 1	0	tests/view/scene-landscape.test.mjs
- 2	0	tests/view/scene-look.test.mjs
- 1	1	tests/view/scene-picture.test.mjs
- 1	0	tests/view/scene-pictures.test.mjs
- 1	0	tests/view/scene-timeline.test.mjs
- 2	2	tests/view/world-area.test.mjs
- 1	1	tests/view/world-look.test.mjs

## Settlements of the cycle and where each stands

- The plan's rows, by number: 1 in D-553; 2 in D-554; 3 in the skill `loop2-play`; 4 in the code, `FAR_SCALE` of `src/browser/view/scene-depth.ts`; 5 and 7 in D-552; 6 in D-555. The foundation step wrote them; I compared them with the code.
- The library with its need of WebGL 2 and its licence: D-550 and the facts `three-js-webgl-requirement` and `three-js-licence`. The still picture: D-551, D-552 and the part `build-tools` of the part map.
- Missed until now and written by this step: the end-of-run window opens at once also where the scene cannot play the effect of the end, because it is not drawn or its pictures have not loaded (To do 14 of the task). It went into D-311; the tests of it stood already.
- I found no missing source, glossary word or invariant. Nothing is deferred.

## Decisions changed

Binding sentences:

- **D-349**: "its picture of 336 × 152 px" is "its frame of 336 × 152 px", and "the whole picture" is "the whole frame". The stylesheet gives the size, no picture does.
- **D-421**: what stays in the shared stylesheet names the animation of the picture band alone, with keyframes the screen Postać uses too; the scene's sprites are gone from it, and "a rule with keyframes that several screens use" joins the kinds.
- **D-311**: its last sentence, as above, shortened to keep the limit of 600 words.

*Rationale*: D-415, the text the orchestrator gave, with "the human" and no name; a few words of D-349 that follow its binding sentence.

*Verification* alone, what a test holds moved into `tests:` and the pair cut to the rest: D-271, D-314, D-315, D-316, D-317, D-319, D-322, D-364, D-365, D-372, D-373, D-550, D-551, D-552, D-553, D-555. Moved the other way, from `tests:` to the comparing agent, because no test holds it now:

- the frost over the tint (D-372);
- the cold layer's place among the layers (D-322) and its leaving the brightness as it is (D-317);
- the value `grayscale(1) brightness(0.55)` of a dead fire and a dead mage (D-316, D-322): a test holds only that the thing is marked grey.

Invariants whose sentences changed: none.

## Orchestrator's notes

- 1 and 3: D-349 and both copies of the skill `loop2-scene-art`.
- 2: D-421 and the comment of `src/browser/headquarters.css`. The comment `src/browser/character-screen.css:277` is true as it stands (the figure moves at the beat of the scene's frames, 160 ms), so I left it.
- 4: D-372. 5 and 6: D-415.
- 7: the foundation check prints no line on those two invariants.

## Checks

- `git -C .the-way rev-parse HEAD`: equal to the gitlink.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors, also after the commit. Once on the way exit 1 (D-311 at 604 words); it passed after I shortened the sentence.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn, 126 info.
- `npm run build`: exit 0.
- `node --test` on the ten test files changed by then, with `end-window-game` and `headquarters-screen`: exit 0, 317 passed. After two more comment lines, `scene-timeline` and `scene-host` again: 75 passed, 0 failed.
- `npx eslint` and `npx prettier --check` on the changed TS and JS files, `git diff --check`: exit 0.
- `python -B -m unittest discover -s tests/<directory> -p <file>` for `test_loop2_scene_art_skill`, `test_scene_art_contrast`, `test_tracked_file_private_paths`, `test_function_and_file_size`, `test_application_build_output`: exit 0 each.
- Not run, as the handoff says: the full gate `npm test` and a `progression` measurement. Not run either: a look in a browser, since nothing a user sees changed.

The change alters no behaviour: in code and stylesheets only comments changed, in tests only `decision:` lines and comments. So no test was written first and there is no walk.

## Own-work check

The requirement most likely unmet: each part named in `tests:` is held by a test that quotes the decision. I compared the clauses with a list of the tests and their `decision:` lines. Four clauses had a test with no line, and I added the lines: the beat of the fire (D-316), a scene hidden by another screen or by the window (D-555), the frost after a death of cold (D-271), the window at once with the pictures still on their way (D-311). New lines also stand for D-314, D-315, D-550, D-552, D-553 and for the still picture holding pixels alone (D-271).

## Other places that state what changed

- Searched in the tracked files without `.the-way`: "336 × 152", "336 x 152", "picture of 336", "size of its picture", "twice its picture", the scene's picture, sprites, frames and layers, "scene-frames", "one selector list", the class and file names of the old scene, D-349 and D-421, and the Polish words for the scene's picture and layers in the Markdown files.
- Changed: comments of `src/browser/headquarters.css`, `src/browser/run-screen.css` and `src/browser/view/world-area.tsx`; the quotations of D-349 in three tests; `loop2-scene-art/SKILL.md` in both copies, kept identical.
- Named only: `loop2-scene-art/preview.mjs:9` says "the scene's picture, the 336 x 152 pixels of" the forest; it is true there, since the script lays things over the still picture.
- The guidelines, the README, the part map and the glossary: the passages the searches found agree with the code. No code was taken over.

## Choices

- "Frame" in D-349; rejected: the bare numbers, which leave "one and two times" with nothing to count. If wrong: one word with its quotations.
- The sentence on the window stands in D-311; rejected: D-551, which speaks of the place of the scene, not of the window. If wrong: one sentence to move.
- D-555 has no pair of examples, since tests hold all of it. If wrong: a pair to write.

## Defects left uncorrected

none

## Reaches beyond the dispatch

none

## Working copies

`.runs/return/` (scripts of search and edit, outputs), removed.

## Unread material

- `plan.md`: only lines 7 to 30 and the headings. The way of working of the-way: the first 26 kB.
- `guidelines/testing.md`: up to the table of the trust boundaries, and the headings of the rest.
- `guidelines/styleguide-browser-view.md`: the diff of the change, the rule of the stylesheets and most of the section on the screen of a map run.
- The reports of the slices: only lines found by search that name something outside their scope.

## Searches not found or unclear

none
